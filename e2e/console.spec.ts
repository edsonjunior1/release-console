import { expect, test } from '@playwright/test';

test('a service selected in releases is highlighted in health and survives a reload', async ({ page }) => {
  await page.goto('/');
  const releases = page.getByTestId('releases');
  const current = page.getByTestId('health').locator('[aria-current]');

  await releases.getByRole('button', { name: 'payments', exact: true }).click();

  await expect(page).toHaveURL(/\?service=payments$/);
  await expect(releases.getByRole('button', { name: /checkout/ })).toHaveCount(1); // the filter chip only
  await expect(current).toContainText('payments');

  await page.reload();
  await expect(current).toContainText('payments');

  await page.goBack();
  await expect(current).toHaveCount(0);
});

test('releases keeps working when health is unavailable', async ({ page }) => {
  await page.route('http://localhost:8102/**', (route) => route.abort());
  await page.goto('/');

  await expect(page.getByRole('alert')).toContainText('Service health is unavailable');
  await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();

  const releases = page.getByTestId('releases');
  await releases.getByRole('button', { name: 'payments', exact: true }).click();
  await releases.getByRole('button', { name: /payments 2\.8\.0/ }).click();
  await expect(releases.getByText('Partial refunds API')).toBeVisible();
});

test('health keeps working when releases is unavailable', async ({ page }) => {
  await page.route('http://localhost:8101/**', (route) => route.abort());
  await page.goto('/?service=payments');

  await expect(page.getByRole('alert')).toContainText('Releases is unavailable');
  await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();
  // The selection still works, because the shell owns it.
  await expect(page.getByTestId('health').locator('[aria-current]')).toContainText('payments');
});

test('the releases title counts the visible releases', async ({ page }) => {
  await page.goto('/');
  const releases = page.getByTestId('releases');
  const title = releases.getByRole('heading', { level: 2 });
  await expect(title).toHaveText('Releases (6)');

  await releases.getByRole('button', { name: 'payments', exact: true }).click();
  await expect(title).toHaveText('Releases (2)');

  await releases.getByRole('button', { name: 'all', exact: true }).click();
  await expect(title).toHaveText('Releases (6)');
});

test('the selection is visible in both remotes', async ({ page }) => {
  await page.goto('/?service=payments');

  // Styles of the remotes depend on variables defined in another package.
  await expect(page.getByTestId('health').locator('[aria-current]')).toHaveCSS(
    'background-color',
    'rgb(228, 239, 246)',
  );
  await expect(page.getByTestId('releases').getByRole('button', { name: 'payments', exact: true })).toHaveCSS(
    'background-color',
    'rgb(13, 90, 135)',
  );
});

test('the status summary follows the selected service', async ({ page }) => {
  await page.goto('/');
  const summary = page.getByRole('list', { name: 'Releases by status' });
  await expect(summary.getByRole('listitem')).toHaveText(['4 deployed', '1 in progress', '1 rolled back']);

  await page.getByTestId('releases').getByRole('button', { name: 'payments', exact: true }).click();
  await expect(summary.getByRole('listitem')).toHaveText(['1 deployed', '1 rolled back']);
});
