import { defineConfig } from '@playwright/test';

const server = (app: string, url: string) => ({
  command: 'npx rspack serve --mode=development',
  cwd: `apps/${app}`,
  url,
  reuseExistingServer: false,
});

export default defineConfig({
  testDir: './e2e',
  // Uses the installed Google Chrome, so there is no browser to download.
  use: { baseURL: 'http://localhost:8100', channel: 'chrome' },
  webServer: [
    server('releases', 'http://localhost:8101/remoteEntry.js'),
    server('health', 'http://localhost:8102/remoteEntry.js'),
    server('shell', 'http://localhost:8100'),
  ],
});
