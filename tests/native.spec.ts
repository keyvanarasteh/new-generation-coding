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

test('desktop update checks resume on reconnect and reuse a recent result', async ({ page }) => {
  await page.clock.install();
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'onLine', {
      configurable: true,
      get: () => sessionStorage.getItem('test-online') === 'yes',
    });
    const signalled = window as typeof window & { isTauri: boolean; __TAURI_INTERNALS__: unknown };
    signalled.isTauri = true;
    signalled.__TAURI_INTERNALS__ = {
      invoke: async (command: string) => {
        if (command === 'native_info') return { version: '0.1.0', platform: 'windows', updater: true };
        if (command === 'plugin:updater|check') {
          const requests = Number(sessionStorage.getItem('test-update-checks'));
          sessionStorage.setItem('test-update-checks', String(requests + 1));
          return { rid: 1, currentVersion: '0.1.0', version: '0.2.0', rawJson: {} };
        }
        if (command === 'plugin:resources|close') return;
        throw new Error(`Unexpected native command ${command}`);
      },
    };
  });
  const checks = () => page.evaluate(() => Number(sessionStorage.getItem('test-update-checks')));

  await page.goto('/');
  await expect(page.locator('[data-native-notice]')).toBeHidden();
  expect(await checks()).toBe(0);

  await page.evaluate(() => {
    sessionStorage.setItem('test-online', 'yes');
    dispatchEvent(new Event('online'));
  });
  await expect(page.locator('[data-native-notice]')).toBeVisible();
  expect(await checks()).toBe(1);

  await page.goto('/tr/learn/first-decision/');
  await expect(page.locator('[data-native-notice]')).toBeVisible();
  expect(await checks()).toBe(1);

  await page.clock.fastForward(6 * 60 * 60 * 1000);
  await expect.poll(checks).toBe(2);
});

test('native analytics queues only opted-in page opens and sends them once on reconnect', async ({ page }) => {
  await page.addInitScript(() => {
    const state = window as typeof window & { isTauri: boolean; __TAURI_INTERNALS__: unknown };
    Object.defineProperty(navigator, 'onLine', {
      configurable: true,
      get: () => sessionStorage.getItem('test-online') === 'yes',
    });
    state.isTauri = true;
    state.__TAURI_INTERNALS__ = {
      invoke: async (command: string, payload?: unknown) => {
        if (command === 'native_info') {
          return { version: '0.1.0', platform: 'windows', updater: false, analytics: true, content_sync: true };
        }
        if (command === 'course_cache_refresh') return true;
        if (command === 'native_analytics_send') {
          const batches = JSON.parse(sessionStorage.getItem('sent-native-views') ?? '[]');
          sessionStorage.setItem('sent-native-views', JSON.stringify([...batches, payload]));
          return;
        }
        throw new Error(`Unexpected command ${command}`);
      },
    };
  });
  const sent = () => page.evaluate(() => JSON.parse(sessionStorage.getItem('sent-native-views') ?? '[]'));
  const queued = () => page.evaluate(() => JSON.parse(localStorage.getItem('ngc-native-analytics-queue') ?? '[]'));

  await page.goto('/');
  await expect(page.locator('[data-course-refresh]')).toBeVisible();
  expect(await queued()).toEqual([]);
  expect(await sent()).toEqual([]);

  await page.goto('/settings/');
  await page.getByRole('button', { name: 'Allow analytics' }).click();
  await page.goto('/fa/learn/first-decision/');
  await expect.poll(queued).toEqual([expect.objectContaining({ path: '/fa/learn/first-decision/' })]);

  await page.evaluate(() => {
    sessionStorage.setItem('test-online', 'yes');
    dispatchEvent(new Event('online'));
  });
  await expect.poll(sent).toEqual([
    { batch: { clientId: expect.any(String), views: [expect.objectContaining({ path: '/fa/learn/first-decision/' })] } },
  ]);
  await expect.poll(queued).toEqual([]);

  await page.evaluate(() => sessionStorage.removeItem('test-online'));
  await page.goto('/tr/learn/first-decision/');
  await expect.poll(queued).toHaveLength(1);
  await page.goto('/settings/');
  await page.getByRole('button', { name: 'Turn off analytics' }).click();
  expect(await queued()).toEqual([]);
  expect(await sent()).toHaveLength(1);
});

test('Android updates await a learner action and a system installer result', async ({ page }) => {
  await page.addInitScript(() => {
    const state = window as typeof window & { isTauri: boolean; __TAURI_INTERNALS__: unknown };
    state.isTauri = true;
    state.__TAURI_INTERNALS__ = {
      invoke: async (command: string, args?: { version: string }) => {
        if (command === 'native_info') return { version: '0.1.0', platform: 'android', apk_updater: true };
        if (command === 'apk_update_check') return '0.2.0';
        if (command === 'apk_update_install') {
          sessionStorage.setItem('test-apk-install', args?.version ?? '');
          return 'needs-permission';
        }
        throw new Error(`Unexpected command ${command}`);
      },
    };
  });
  await page.goto('/settings/');
  const install = page.getByRole('button', { name: 'Install APK' });
  await expect(install).toBeVisible();
  expect(await page.evaluate(() => sessionStorage.getItem('test-apk-install'))).toBeNull();
  await install.click();
  await expect(page.getByText('Allow app installs in Android settings, then try again.')).toBeVisible();
  expect(await page.evaluate(() => sessionStorage.getItem('test-apk-install'))).toBe('0.2.0');
});
