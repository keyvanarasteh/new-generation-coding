import { expect, test } from '@playwright/test';

test('bundled locale routes and local assets work without the hosted course', async ({ page }) => {
  await page.route('https://**/*', (route) => route.abort());

  for (const [path, lang, direction] of [
    ['', 'en', 'ltr'], ['tr/', 'tr', 'ltr'], ['fa/', 'fa', 'rtl'],
  ]) {
    const response = await page.goto(`/${path}learn/first-decision/`);
    expect(response?.ok()).toBe(true);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('html')).toHaveAttribute('dir', direction);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="manifest"]')).toHaveCount(0);

    await page.goto(`/${path}settings/`);
    await expect(page.locator('#app-updates')).toBeVisible();
    await expect(page.locator('#color-mode')).toBeVisible();
  }
  expect((await page.request.get('/sw.js')).status()).toBe(404);
});

test('native build opens the bundled JSON fixture within a lesson', async ({ page }) => {
  await page.goto('/learn/port-capstone-project-to-second-language/');
  const fixture = page.locator('[data-native-fixture]').first();
  await fixture.locator('xpath=ancestor::details[1]/summary').click();
  await fixture.locator('summary').click();
  const field = fixture.locator('textarea');
  const fixtureUrl = await fixture.getAttribute('data-fixture-url');
  expect(fixtureUrl).toBe('/fixtures/fixture-attendance-eligibility.json');
  await expect(field).toHaveValue(/"fixtureId": "fixture-attendance-eligibility"/);
  await fixture.locator('[data-select-json]').click();
  await expect(field).toBeFocused();
  await expect.poll(() => field.evaluate((element: HTMLTextAreaElement) =>
    element.value.slice(element.selectionStart, element.selectionEnd),
  )).toBe(await field.inputValue());
});
