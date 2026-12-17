import { defineConfig } from '@rspack/cli';
import type { Configuration } from '@rspack/core';
import { withZephyr } from 'zephyr-rspack-plugin';
import { rspack } from '@rspack/core';
import { ModuleFederationPlugin } from '@module-federation/enhanced/rspack';
import { NxReadySignalPlugin } from '@nx/rspack/ready-signal';
import { ReactRefreshRspackPlugin } from '@rspack/plugin-react-refresh';
import { execSync } from 'node:child_process';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

// __dirname is undefined when @rspack/cli loads this config as ESM (it
// does, because the file uses `import` statements). Derive it from the
// module URL so the config works regardless of how the loader interprets it.
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const PORT = 8101;
const NAME = 'releases';
// Shown in the UI so it is visible which build of each app is loaded.
const BUILD_SHA = execSync('git rev-parse --short HEAD', { cwd: __dirname }).toString().trim();
// localhost (and its subdomains), 127.0.0.1 or [::1], on any port.
const LOCAL_ORIGIN = /^https?:\/\/(?:(?:[^:]+\.)?localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/;

// Read mode from the rspack CLI arg (`--mode=development|production`) so the
// config works the same on Windows + POSIX without depending on a shell
// `NODE_ENV=...` prefix.
export default defineConfig(async (_env, argv) => {
  const isDev = argv.mode !== 'production';
  const config: Configuration = {
    context: __dirname,
    entry: { main: './src/index.ts' },
    output: {
      path: path.resolve(__dirname, 'dist'),
      publicPath: 'auto',
      uniqueName: NAME,
      clean: true,
      // Zephyr allows stale-while-revalidate on these files. Without a content hash a
      // browser can combine a new remoteEntry.js with the previous version's chunks.
      filename: '[name].[contenthash:8].js',
      chunkFilename: '[name].[contenthash:8].js',
      cssFilename: '[name].[contenthash:8].css',
      cssChunkFilename: '[name].[contenthash:8].css',
    },
    devServer: {
      port: PORT,
      historyApiFallback: true,
      hot: true,
      // Lets consumers on local origins fetch the manifest and hot updates.
      headers: (req): Record<string, string> => {
        const origin = req.headers.origin;
        return origin && LOCAL_ORIGIN.test(origin)
          ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' }
          : { Vary: 'Origin' };
      },
    },
    resolve: { extensions: ['...', '.ts', '.tsx', '.jsx'] },
    module: {
      // Custom properties keep their names, so that components can read the ones of @release-console/ui.
      parser: { 'css/auto': { namedExports: false, dashedIdents: false } },
      rules: [
        // *.module.css is scoped, any other .css file is global.
        { test: /\.css$/, type: 'css/auto' },
        {
          test: /\.(j|t)sx?$/,
          exclude: [/node_modules/],
          use: {
            loader: 'builtin:swc-loader',
            options: {
              jsc: {
                parser: { syntax: 'typescript', tsx: true },
                transform: {
                  react: { runtime: 'automatic', development: isDev, refresh: isDev },
                },
              },
              env: { targets: 'Chrome >= 87, Firefox >= 78, Edge >= 88, Safari >= 14' },
            },
          },
        },
      ],
    },
    plugins: [
      isDev && new ReactRefreshRspackPlugin(),
      new rspack.DefinePlugin({ __BUILD_SHA__: JSON.stringify(BUILD_SHA) }),
      // excludeChunks is REQUIRED on a provider: without it the federation
      // remoteEntry chunk gets injected into the standalone HTML and breaks
      // direct serves.
      new rspack.HtmlRspackPlugin({ template: './index.html', excludeChunks: [NAME] }),
      new ModuleFederationPlugin({
        name: NAME,
        filename: 'remoteEntry.js',
        exposes: {
          './App': './src/App.tsx',
        },
        shared: {
          react: { singleton: true, requiredVersion: '^19.0.0' },
          'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
        },
        dts: false,
      }),
      new NxReadySignalPlugin(),
    ].filter(Boolean),
  };

  // Only production builds publish to Zephyr.
  return isDev ? config : withZephyr()(config);
});
