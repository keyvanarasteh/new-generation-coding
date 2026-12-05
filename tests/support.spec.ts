import { expect, test, type Route } from '@playwright/test';

const endpoint = 'https://qrofessor.com/api';
const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST',
  'Access-Control-Allow-Headers': 'Content-Type',
};

async function respond(route: Route, status: number) {
  if (route.request().method() === 'OPTIONS') {
    await route.fulfill({ status: 204, headers });
    return;
  }
  await route.fulfill({
    status, headers,
    json: status < 300 ? { success: true, status: 'success' } : { success: false, status: 'error' },
  });
}

test.describe('on a Turkish device', () => {
  test.use({ locale: 'tr-TR' });

  test('the entry page follows the device language until a course language is chosen', async ({ page }) => {
    await page.goto('./');
    await expect(page).toHaveURL(/\/tr\/$/);
    await expect(page.locator('.site-header [hreflang]')).toHaveCount(0);

    await page.goto('learn/first-decision/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.goto('tr/settings/');
    const language = page.getByLabel('Kurs dili');
    await expect(language).toHaveValue('system');
    await language.selectOption('en');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).not.toHaveURL(/\/tr\//);

    await page.goto('tr/learn/first-decision/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).not.toHaveURL(/\/tr\//);
    await expect(page).toHaveURL(/\/learn\/first-decision\/$/);
    await page.goto('./');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.goto('settings/');
    await expect(page.getByLabel('Course language')).toHaveValue('en');
    await page.getByLabel('Course language').selectOption('system');
    await expect(page).toHaveURL(/\/tr\/settings\/$/);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('settings links to each course language', async ({ page }) => {
    await page.goto('fa/settings/');
    const languages = page.getByRole('navigation', { name: 'زبان' });
    await expect(languages.getByRole('link')).toHaveCount(3);
    await languages.getByRole('link', { name: 'Türkçe' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
    await expect(page).toHaveURL(/\/tr\/settings\/$/);
  });
});

for (const [platform, userAgent, body, titleWeight] of [
  ['ios', 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148', '17px', '700'],
  ['android', 'Mozilla/5.0 (Linux; Android 16; Pixel 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Mobile Safari/537.36', '16px', '400'],
] as const) {
  test.describe(`on ${platform}`, () => {
    test.use({ userAgent });

    test('pages use the platform type scale', async ({ page }) => {
      await page.goto('settings/');
      await expect(page.locator('html')).toHaveAttribute('data-platform', platform);
      await expect(page.locator('body')).toHaveCSS('font-size', body);
      await expect(page.locator('h1')).toHaveCSS('font-weight', titleWeight);
      await page.goto('fa/settings/');
      await expect(page.locator('body')).toHaveCSS('letter-spacing', 'normal');
      expect(await page.locator('body').evaluate((element) => getComputedStyle(element).fontFamily)).toMatch(/^Vazirmatn/);
    });
  });
}

test('appearance follows the system unless a course preference is saved', async ({ page, context }) => {
  const canvas = page.locator('html');
  const override = page.locator('[data-theme-override]');
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('settings/');
  const group = page.getByRole('radiogroup', { name: 'Color mode' });
  await expect(group.getByRole('radio', { name: 'System' })).toBeChecked();
  await expect(canvas).toHaveCSS('background-color', 'rgb(16, 23, 20)');

  const secondTab = await context.newPage();
  await secondTab.goto('tr/settings/');
  await group.getByRole('radio', { name: 'Light' }).check();
  await expect(canvas).toHaveCSS('background-color', 'rgb(246, 248, 245)');
  await expect(override).toHaveAttribute('content', '#f6f8f5');
  await expect(override).not.toHaveAttribute('media');
  await expect(secondTab.getByRole('radiogroup', { name: 'Renk modu' }).getByRole('radio', { name: 'Açık' })).toBeChecked();

  await page.goto('fa/settings/');
  const persianGroup = page.getByRole('radiogroup', { name: 'حالت رنگ' });
  await expect(persianGroup.getByRole('radio', { name: 'روشن' })).toBeChecked();
  await persianGroup.getByRole('radio', { name: 'تیره' }).check();
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('fa/learn/first-decision/');
  await expect(canvas).toHaveCSS('background-color', 'rgb(16, 23, 20)');

  await page.goto('fa/settings/');
  await persianGroup.getByRole('radio', { name: 'مطابق دستگاه' }).check();
  await expect(canvas).toHaveCSS('background-color', 'rgb(246, 248, 245)');
  await expect(override).toHaveAttribute('media', 'not all');
  await expect(secondTab.getByRole('radiogroup', { name: 'Renk modu' }).getByRole('radio', { name: 'Sistem' })).toBeChecked();
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(canvas).toHaveCSS('background-color', 'rgb(16, 23, 20)');
});

test('the site menu opens from the reading edge and links to appearance settings', async ({ page }) => {
  const width = 390;
  await page.setViewportSize({ width, height: 844 });
  await page.goto('fa/learn/first-decision/');
  const trigger = page.getByRole('button', { name: 'منو', exact: true });
  const drawer = page.getByRole('dialog', { name: 'منو' });
  await trigger.click();
  await expect(drawer.getByRole('button', { name: 'بستن' })).toBeFocused();
  const bounds = (await drawer.boundingBox())!;
  expect(bounds.x + bounds.width).toBe(width);
  expect(bounds.height).toBe(844);
  await page.mouse.click(5, 300);
  await expect(drawer).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.press('Enter');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await trigger.press('Enter');
  await drawer.getByRole('link', { name: 'تنظیمات' }).click();
  await expect(page.getByRole('radiogroup', { name: 'حالت رنگ' })).toBeVisible();

  await page.goto('tr/feedback/');
  await page.getByRole('button', { name: 'Menü' }).click();
  const turkishDrawer = page.getByRole('dialog', { name: 'Menü' });
  await expect(turkishDrawer.getByRole('link', { name: 'Geri bildirim' })).toHaveAttribute('aria-current', 'page');
  expect((await turkishDrawer.boundingBox())?.x).toBe(0);

  await page.goto('fa/');
  await trigger.click();
  await expect(drawer.locator('.drawer-credit')).toHaveCount(0);
  await expect(drawer.locator('.drawer-utility a[data-tooltip]')).toHaveCount(3);
  await drawer.locator('a[href$="#curriculum"]').click();
  await expect(page).toHaveURL(/#curriculum$/);
  await expect(page.locator('#curriculum')).toBeFocused();
  await expect(page.locator('#curriculum')).toHaveCSS('outline-style', 'none');
  await expect(page.locator('.lesson-row a').first()).toHaveCSS('text-decoration-line', 'none');
});

test('feedback requires acknowledgment and retains the draft if delivery is limited', async ({ page }) => {
  const submissions: { payload: unknown; headers: Record<string, string> }[] = [];
  await page.route(endpoint + '/public-feedback', async (route) => {
    if (route.request().method() === 'POST') {
      submissions.push({ payload: route.request().postDataJSON(), headers: route.request().headers() });
    }
    await respond(route, submissions.length < 2 ? 429 : 200);
  });

  await page.goto('feedback/');
  await page.getByLabel('Category').selectOption('content');
  await page.getByLabel('Title').fill('Translation example');
  await page.getByLabel('What happened or what would you improve?').fill('A practice label could be clearer.');
  await page.getByRole('button', { name: 'Send feedback' }).click();
  expect(submissions).toHaveLength(0);

  await page.getByLabel('I understand this feedback is sent to administrators.').check();
  await page.getByRole('button', { name: 'Send feedback' }).click();
  await expect(page.locator('[data-support-status]')).toContainText('limiting requests');
  await expect(page.getByLabel('Title')).toHaveValue('Translation example');

  await page.getByRole('button', { name: 'Send feedback' }).click();
  await expect(page.locator('[data-support-status]')).toHaveText('Received by Core API.');
  await expect(page.getByLabel('Title')).toHaveValue('');
  expect(submissions).toHaveLength(2);
  expect(submissions[1].payload).toEqual({
    app_id: 'new-generation-coding',
    type: 'content',
    message: 'Translation example\n\nA practice label could be clearer.',
    metadata: '{"locale":"en"}',
  });
  expect(submissions[1].headers.authorization).toBeUndefined();
  expect(submissions[1].headers.cookie).toBeUndefined();
});

test('diagnostics are opt-in and only send a sanitized report when requested', async ({ page, baseURL }) => {
  const reports: unknown[] = [];
  await page.route(endpoint + '/telemetry/ingest', async (route) => {
    if (route.request().method() === 'POST') reports.push(route.request().postDataJSON());
    await respond(route, reports.length === 1 ? 500 : 201);
  });

  await page.goto('settings/');
  const settings = page.getByLabel('Save one diagnostic report on this device');
  await expect(settings).not.toBeChecked();
  await page.evaluate(() => window.dispatchEvent(new ErrorEvent('error', { message: 'secret-before-consent' })));
  await expect(page.locator('[data-diagnostic-report]')).toBeHidden();
  await settings.check();

  await page.goto('fa/learn/first-decision/?token=private-query#private-fragment');
  await page.evaluate(({ file }) => {
    window.dispatchEvent(new ErrorEvent('error', {
      message: 'secret-message user@example.com',
      filename: file,
      lineno: 17,
      error: new Error('secret-stack'),
    }));
  }, { file: new URL('_astro/Lesson.ABC.js?token=secret-file', baseURL).href });
  expect(reports).toHaveLength(0);

  await page.goto('settings/');
  await expect(settings).toBeChecked();
  await page.getByText('View report before sending', { exact: true }).click();
  const preview = page.locator('[data-diagnostic-report] pre');
  await expect(preview).toContainText('Lesson.ABC.js');
  await expect(preview).not.toContainText(/secret|private-(query|fragment)|user@example/);
  await page.getByRole('button', { name: 'Send report' }).click();
  await expect(page.locator('[data-support-status]')).toContainText('did not confirm');
  await expect(preview).toBeVisible();
  await page.getByRole('button', { name: 'Send report' }).click();
  await expect(page.locator('[data-support-status]')).toHaveText('Received by Core API.');
  await expect(page.locator('[data-diagnostic-report]')).toBeHidden();
  expect(reports).toHaveLength(2);
  expect(reports[0]).toEqual(reports[1]);
  expect(reports[1]).toEqual({
    request_id: expect.any(String),
    method: 'CLIENT',
    path: new URL('fa/learn/first-decision/', baseURL).pathname,
    resolver: 'browser-runtime',
    status_code: 500,
    duration_ms: 0,
    source: 'new-generation-coding',
    error_message: 'script-error',
    metadata: { locale: 'fa', script: 'Lesson.ABC.js', line: 17 },
  });

  await page.evaluate(() => window.dispatchEvent(new ErrorEvent('error', { message: 'discard-me' })));
  await expect(page.locator('[data-diagnostic-report]')).toBeVisible();
  await settings.uncheck();
  await expect(page.locator('[data-diagnostic-report]')).toBeHidden();
  await settings.check();
  await expect(page.locator('[data-diagnostic-empty]')).toBeVisible();
  expect(reports).toHaveLength(2);
});

test('feedback, settings, and legal documents are localized and linked', async ({ page, request }) => {
  const license = await request.get('license.txt');
  expect(license.ok()).toBe(true);
  expect(await license.text()).toContain('Apache License');
  for (const [prefix, language, direction] of [['', 'en', 'ltr'], ['tr/', 'tr', 'ltr'], ['fa/', 'fa', 'rtl']]) {
    await page.goto(prefix + 'legal/');
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page.locator('html')).toHaveAttribute('dir', direction);
    const docs = await page.locator('.legal-index a').evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
    expect(docs).toHaveLength(6);
    for (const url of docs) {
      const response = await request.get(url);
      expect(response.ok(), url).toBe(true);
      expect(await response.text(), url).toContain('legal-content');
    }
    await page.goto(prefix + 'feedback/');
    await expect(page.locator('[data-feedback-form]')).toBeVisible();
    await page.goto(prefix + 'settings/');
    await expect(page.locator('[data-diagnostic-settings]')).toBeVisible();
    await expect(page.locator('footer')).toHaveCount(0);
    expect(await page.locator('.settings-group > .settings-group-title + .settings-card').count()).toBeGreaterThanOrEqual(4);
    await expect(page.locator('.page-header .lead')).toHaveCount(0);
    await expect(page.locator('meta[name="viewport"]')).toHaveAttribute('content', /user-scalable=no/);
  }
});

test('a simultaneous tap inside the drawer does not cancel a backdrop tap', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('learn/first-decision/');
  const trigger = page.getByRole('button', { name: 'Menu', exact: true });
  const drawer = page.getByRole('dialog', { name: 'Menu' });
  await trigger.click();

  const backdropTouch = { pointerId: 1, pointerType: 'touch', clientX: 380, clientY: 250, bubbles: true };
  await drawer.dispatchEvent('pointerdown', backdropTouch);
  await drawer.locator('.drawer-header').dispatchEvent('pointerdown', {
    pointerId: 2, pointerType: 'touch', clientX: 100, clientY: 40, bubbles: true,
  });
  await drawer.dispatchEvent('pointerup', backdropTouch);
  await expect(drawer).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('shared light and dark theme colors meet contrast targets', async ({ page }) => {
  const pairs = [
    ['--ink', '--paper', 4.5], ['--ink', '--canvas', 4.5], ['--muted', '--paper', 4.5],
    ['--muted', '--canvas', 4.5], ['--muted', '--soft', 4.5], ['--accent', '--paper', 4.5],
    ['--accent', '--canvas', 4.5], ['--accent', '--soft', 4.5], ['--button-text', '--button', 4.5],
    ['--highlight-ink', '--highlight', 4.5], ['--notice-ink', '--notice-surface', 4.5],
    ['--control-line', '--paper', 3], ['--control-line', '--canvas', 3],
    ['--ink', '--elevated', 4.5], ['--focus', '--canvas', 3], ['--focus', '--paper', 3],
    ['--success', '--success-surface', 4.5], ['--success', '--paper', 4.5], ['--ink', '--success-surface', 4.5],
    ['--error', '--error-surface', 4.5], ['--error', '--paper', 4.5], ['--ink', '--error-surface', 4.5],
    ['--warning', '--warning-surface', 4.5], ['--info', '--info-surface', 4.5],
  ] as const;

  await page.goto('settings/');
  for (const [theme, label] of [['light', 'Light'], ['dark', 'Dark']] as const) {
    await page.getByRole('radiogroup', { name: 'Color mode' }).getByRole('radio', { name: label }).check();
    const ratios = await page.evaluate((tokens) => {
      const probe = document.createElement('span');
      document.body.append(probe);
      function luminance(token: string) {
        probe.style.color = `var(${token})`;
        const rgb = getComputedStyle(probe).color.match(/\d+/g)!.map(Number);
        return rgb.reduce((sum, channel, index) => {
          const value = channel / 255;
          const linear = value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
          return sum + linear * [0.2126, 0.7152, 0.0722][index];
        }, 0);
      }

      const result = tokens.map(([foreground, background]) => {
        const a = luminance(foreground);
        const b = luminance(background);
        return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      });
      probe.remove();
      return result;
    }, pairs);
    pairs.forEach(([foreground, background, minimum], index) => {
      expect(ratios[index], `${theme}: ${foreground} on ${background}`).toBeGreaterThanOrEqual(minimum);
    });
  }
});
