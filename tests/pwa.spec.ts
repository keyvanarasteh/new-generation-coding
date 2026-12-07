import { chromium, expect, test, type Page } from '@playwright/test';

async function waitForWorker(page: Page) {
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)), { timeout: 25_000 }).toBe(true);
}

test('manifests share an install ID and use the correct locale, paths, and icons', async ({ page, request, baseURL }) => {
  const scope = new URL(baseURL!).pathname;
  for (const [locale, prefix, manifest, direction] of [
    ['en', './', 'manifest.webmanifest', 'ltr'],
    ['tr', 'tr/', 'manifest-tr.webmanifest', 'ltr'],
    ['fa', 'fa/', 'manifest-fa.webmanifest', 'rtl'],
  ]) {
    await page.goto(prefix);
    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', scope + manifest);
    const headerMark = page.locator('.brand [data-icon-layer="milestone"]');
    await page.emulateMedia({ colorScheme: 'light' });
    await expect(headerMark).toHaveCSS('fill', 'rgb(0, 113, 227)');
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(headerMark).toHaveCSS('fill', 'rgb(41, 151, 255)');
    const darkFavicon = page.locator('link[rel="icon"][media="(prefers-color-scheme: dark)"]');
    await expect(darkFavicon).toHaveAttribute('href', scope + 'pwa/favicon-dark.svg');
    expect((await request.get('pwa/favicon-dark.svg')).ok()).toBe(true);
    const response = await request.get(manifest);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toContain('application/manifest+json');
    const data = await response.json();
    expect(data).toMatchObject({
      id: scope, scope, start_url: new URL(prefix, baseURL).pathname,
      lang: locale, dir: direction, display: 'standalone',
    });
    expect(data.icons.map(({ sizes, purpose }: { sizes: string; purpose: string }) => [sizes, purpose])).toEqual([
      ['192x192', 'any'], ['512x512', 'any'], ['192x192', 'maskable'], ['512x512', 'maskable'],
    ]);
    for (const { src, sizes } of data.icons) {
      const icon = await request.get(src);
      const png = await icon.body();
      expect(png.readUInt32BE(16)).toBe(Number(sizes.split('x')[0]));
      expect(png.readUInt32BE(20)).toBe(Number(sizes.split('x')[1]));
    }
  }
  const launch = page.locator('link[rel="apple-touch-startup-image"]');
  await expect(launch).toHaveCount(80);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(4);
  for (const [size, mode] of [['1260x2736', 'light'], ['2752x2064', 'dark']]) {
    const image = await request.get(`pwa/startup/launch-${size}-${mode}.png`);
    expect(image.ok()).toBe(true);
    const [width, height] = size.split('x').map(Number);
    const bytes = await image.body();
    expect(bytes.readUInt32BE(16)).toBe(width);
    expect(bytes.readUInt32BE(20)).toBe(height);
  }
  const ico = await request.get('favicon.ico');
  expect((await ico.body()).readUInt16LE(4)).toBe(3);
});

test('Chromium considers the app installable with its manifest', async ({ baseURL, launchOptions }, testInfo) => {
  const context = await chromium.launchPersistentContext(testInfo.outputPath('installation-profile'), {
    ...launchOptions,
  });
  try {
    const page = context.pages()[0] ?? await context.newPage();
    await page.goto(baseURL!);
    await waitForWorker(page);
    const session = await context.newCDPSession(page);
    const { installabilityErrors } = await session.send('Page.getInstallabilityErrors');
    expect(installabilityErrors).toEqual([]);
  } finally {
    await context.close();
  }
});

test('the splash resolves and only marks the first home visit in a tab', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('[data-course-splash]')).toBeHidden();
  expect(await page.evaluate(() => Object.keys(sessionStorage).some((key) => key.startsWith('ngc-splash:')))).toBe(true);
  await page.goto('tr/');
  await expect(page.locator('[data-course-splash]')).toBeHidden();
  await page.goto('learn/first-decision/');
  await expect(page.locator('[data-course-splash]')).toHaveCount(0);
});

test('unvisited lessons open offline with activities and localized fallback', async ({ page, context }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('settings/');
  await waitForWorker(page);
  await page.getByRole('radiogroup', { name: 'Color mode' }).getByRole('radio', { name: 'Dark' }).check();
  await context.setOffline(true);

  await page.goto('fa/learn/test-boundaries/?offline-test=1');
  await expect(page.locator('.site-header [data-connection-status]')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(16, 23, 20)');
  const font = await page.evaluate(async () => {
    const faces = await document.fonts.load('400 16px Vazirmatn', 'فارسی');
    return faces.some((face) => face.status === 'loaded');
  });
  expect(font).toBe(true);
  await page.locator('[data-compare]').nth(1).click();
  await expect(page.locator('[data-case-row][data-selected]')).toContainText('قبول');
  await page.locator('[data-wizard-next]').click();
  await page.locator('[data-wizard-next]').click();
  await page.getByRole('checkbox').check();
  await page.reload();
  await page.locator('[data-compare]').nth(1).click();
  await page.locator('[data-wizard-next]').click();
  await page.locator('[data-wizard-next]').click();
  await expect(page.getByRole('checkbox')).toBeChecked();
  await page.goto('tr/learn/test-boundaries/?offline-test=1');
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
  await page.locator('[data-compare]').nth(1).click();
  await page.locator('[data-wizard-next]').click();
  await page.locator('[data-wizard-next]').click();
  await expect(page.getByRole('checkbox')).toBeChecked();
  const result = await page.goto('tr/learn/route-not-in-the-release/');
  expect(result?.status()).toBe(503);
  await expect(page.getByRole('heading', { name: 'Bu sayfaya çevrimdışı erişilemiyor' })).toBeVisible();
});

test('a waiting update applies by choice without clearing progress or another cache', async ({ page, context, baseURL }) => {
  await page.goto('learn/first-decision/');
  await waitForWorker(page);
  await page.locator('[data-trace-next]').click();
  await page.locator('[data-wizard-next]').click();
  await page.locator('[data-wizard-next]').click();
  await page.getByRole('checkbox').check();
  await page.evaluate(() => caches.open('unrelated-app-cache'));
  await context.addCookies([{ name: 'pwa-test-revision', value: '2', url: baseURL! }]);
  await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.getRegistration();
    await registration!.update();
  });
  const update = page.locator('.site-header').getByRole('button', { name: 'Reload to update' });
  await expect(update).toBeVisible({ timeout: 25_000 });
  await context.setOffline(true);
  await expect(update).toBeDisabled();
  await context.setOffline(false);
  await expect(update).toBeEnabled();
  await expect(page.getByRole('checkbox')).toBeChecked();
  await Promise.all([page.waitForEvent('load'), update.click()]);
  await page.locator('[data-wizard-pill="2"]').click();
  await expect(page.getByRole('checkbox')).toBeChecked();
  expect(await page.evaluate(async () => (await caches.keys()).includes('unrelated-app-cache'))).toBe(true);
});
