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

test('appearance follows the system unless a course preference is saved', async ({ page, context }) => {
  const canvas = page.locator('html');
  const override = page.locator('[data-theme-override]');
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('settings/');
  const choice = page.getByLabel('Color mode');
  await expect(choice).toHaveValue('system');
  await expect(canvas).toHaveCSS('background-color', 'rgb(19, 26, 22)');

  const secondTab = await context.newPage();
  await secondTab.goto('tr/settings/');
  await choice.selectOption('light');
  await expect(canvas).toHaveCSS('background-color', 'rgb(245, 247, 243)');
  await expect(override).toHaveAttribute('content', '#f5f7f3');
  await expect(override).not.toHaveAttribute('media');
  await expect(secondTab.getByLabel('Renk modu')).toHaveValue('light');

  await page.goto('fa/settings/');
  const persianChoice = page.getByLabel('حالت رنگ');
  await expect(persianChoice).toHaveValue('light');
  await persianChoice.selectOption('dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('fa/learn/first-decision/');
  await expect(canvas).toHaveCSS('background-color', 'rgb(19, 26, 22)');

  await page.goto('fa/settings/');
  await persianChoice.selectOption('system');
  await expect(canvas).toHaveCSS('background-color', 'rgb(245, 247, 243)');
  await expect(override).toHaveAttribute('media', 'not all');
  await expect(secondTab.getByLabel('Renk modu')).toHaveValue('system');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(canvas).toHaveCSS('background-color', 'rgb(19, 26, 22)');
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
  await expect(page.getByLabel('حالت رنگ')).toBeVisible();

  await page.goto('tr/feedback/');
  await page.getByRole('button', { name: 'Menü' }).click();
  const turkishDrawer = page.getByRole('dialog', { name: 'Menü' });
  await expect(turkishDrawer.getByRole('link', { name: 'Geri bildirim' })).toHaveAttribute('aria-current', 'page');
  expect((await turkishDrawer.boundingBox())?.x).toBe(0);

  await page.goto('fa/');
  await trigger.click();
  await drawer.locator('a[href$="#curriculum"]').click();
  await expect(page).toHaveURL(/#curriculum$/);
  await expect(page.locator('#curriculum')).toBeFocused();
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

  await page.getByLabel('I understand this feedback may be public.').check();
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
  }
});
