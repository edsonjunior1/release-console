import { execFileSync } from 'node:child_process';
import { readdirSync, rmSync } from 'node:fs';
import { expect, test } from '@playwright/test';

// Zephyr lets browsers reuse a stale file while revalidating it. A file that keeps
// its name between versions can then be combined with a newer remoteEntry.js.
for (const app of ['shell', 'releases', 'health']) {
  test(`every file of ${app} but the federation entry has a content hash`, () => {
    const out = test.info().outputPath('dist');
    // Development mode builds without publishing to Zephyr.
    execFileSync('npx', ['rspack', 'build', '--mode=development', '--output-path', out], {
      cwd: `apps/${app}`,
    });

    const files = readdirSync(out).filter((file) => /\.(js|css)$/.test(file));
    rmSync(out, { recursive: true });

    expect(files.length).toBeGreaterThan(1);
    expect(
      files.filter((file) => file !== 'remoteEntry.js' && !/\.[0-9a-f]{8}\.(js|css)$/.test(file)),
    ).toEqual([]);
  });
}
