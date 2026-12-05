import { expect, test } from '@playwright/test';

test('all localized lessons and alternate routes have tasks and activities', async ({ page, request }) => {
  test.setTimeout(60_000);
  for (const [locale, prefix, direction] of [['en', '', 'ltr'], ['tr', 'tr/', 'ltr'], ['fa', 'fa/', 'rtl']]) {
    await page.goto(prefix || './');
    await expect(page.locator('#curriculum progress')).toHaveAttribute('max', '105');
    await expect(page.locator('.pilot-path a')).toHaveCount(7);
    const links = await page.locator('.lesson-row a').evaluateAll((nodes) => nodes.map((node) => (node as HTMLAnchorElement).href));
    expect(new Set(links).size).toBe(105);

    for (let offset = 0; offset < links.length; offset += 8) {
      await Promise.all(links.slice(offset, offset + 8).map(async (href) => {
        const result = await request.get(href);
        expect(result.ok(), href).toBe(true);
        const html = await result.text();
        expect(html, href).toContain(`<html lang="${locale}" dir="${direction}"`);
        expect(html, href).toContain('data-learner-task');
        expect(html, href).toContain('data-lesson=');
        const sibling = new URL(href);
        const slug = sibling.pathname.split('/').at(-2);
        const basePath = sibling.pathname.replace(/(?:tr\/|fa\/)?learn\/[^/]+\/$/, '');
        for (const alternate of [['en', ''], ['tr', 'tr/'], ['fa', 'fa/']]) {
          const route = `${basePath}${alternate[1]}learn/${slug}/`;
          expect(html, href).toContain(`hreflang="${alternate[0]}" href="`);
          expect(html, href).toMatch(new RegExp(`hreflang="${alternate[0]}" href="[^"]*${route}"`));
        }
        expect(html, href).toMatch(/data-activity="(compare|classify|order|trace)"|data-trace-controls/);
        if (href.includes('/build-')) expect(html, href).toContain('data-project-brief');
      }));
    }
  }
});

test('keyboard sorting updates bins and progress survives a language change', async ({ page, context }) => {
  await page.goto('learn/name-inputs-outputs/');
  const selects = page.locator('select');
  await selects.first().focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await selects.first().selectOption('input');
  await selects.nth(1).selectOption('input');
  await selects.nth(2).selectOption('input');
  await expect(page.locator('[data-bin="input"] li')).toHaveCount(3);
  await page.getByRole('button', { name: 'Check your choices' }).click();
  await expect(page.locator('[data-outcome]')).toHaveText('Try again');
  await selects.nth(1).selectOption('output');
  await expect(page.locator('[data-bin="input"] li')).toHaveCount(2);
  await expect(page.locator('[data-bin="output"] li')).toHaveCount(1);
  await page.getByRole('button', { name: 'Check your choices' }).click();
  await expect(page.locator('[data-outcome]')).toHaveText('Correct');
  await expect(page.locator('[data-micro-visual="classify"]')).toBeVisible();
  await expect(page.locator('[data-wizard-step="1"]')).toBeHidden();
  await page.locator('[data-wizard-next]').click();
  await expect(page.locator('[data-wizard-step="1"]')).toBeVisible();
  await page.locator('[data-wizard-next]').click();

  const dashboard = await context.newPage();
  await dashboard.goto('./');
  await page.getByRole('checkbox').check();
  await expect(dashboard.locator('progress')).toHaveAttribute('value', '1');
  await page.reload();
  await page.locator('[data-wizard-pill="2"]').click();
  await expect(page.getByRole('checkbox')).toBeChecked();
  const settings = await context.newPage();
  await settings.goto('settings/');
  await settings.getByLabel('Course language').selectOption('fa');
  await expect(settings).toHaveURL(/\/fa\/settings\/$/);
  await page.reload();
  await expect(page).toHaveURL(/\/fa\/learn\/name-inputs-outputs\/$/);
  await page.locator('[data-wizard-pill="2"]').click();
  await expect(page.getByRole('checkbox')).toBeChecked();
  await page.getByRole('checkbox').uncheck();
  await expect(dashboard.locator('progress')).toHaveAttribute('value', '0');
});

test('sequence motion traces a blocked dependency and completes the corrected order', async ({ page }) => {
  await page.goto('learn/put-steps-in-order/');
  for (const index of [1, 2, 0]) await page.locator(`[data-order-choice="${index}"]`).click();
  await page.getByRole('button', { name: 'Run this sequence' }).click();
  await expect(page.locator('[data-outcome]')).toContainText('Read the requested slot');
  await expect(page.locator('[data-blocked-step]')).toHaveCount(1);

  await page.getByRole('button', { name: 'Start over' }).click();
  for (const index of [0, 1, 2]) await page.locator(`[data-order-choice="${index}"]`).click();
  await page.getByRole('button', { name: 'Run this sequence' }).click();
  await page.getByRole('button', { name: 'Next step' }).click();
  await page.getByRole('button', { name: 'Next step' }).click();
  await expect(page.locator('[data-outcome]')).toContainText('End');
  await expect(page.getByRole('button', { name: 'Next step' })).toBeDisabled();
});

test('loop and branching diagrams follow the current step', async ({ page }) => {
  await page.goto('learn/repeat-until-done/');
  await expect(page.locator('[data-remaining]')).toHaveText('2');
  await page.getByRole('button', { name: 'Next step' }).click();
  await expect(page.locator('[data-remaining]')).toHaveText('1');
  await page.goto('learn/trace-nested-decision/');
  await expect(page.locator('[data-path-node="0"]')).toHaveAttribute('data-active');
  await page.getByRole('button', { name: 'Next step' }).click();
  await expect(page.locator('[data-path-node="1"]')).toHaveAttribute('data-active');
});

test('state and truth tables show their checks', async ({ page }) => {
  await page.goto('learn/watch-variable-change/');
  await expect(page.locator('[data-step-state]').nth(0)).toContainText('2');
  await expect(page.locator('[data-step-state]').nth(1)).toHaveText('—');
  await page.getByRole('button', { name: 'Next step' }).click();
  await expect(page.locator('[data-step-state]').nth(1)).toContainText('1');

  await page.goto('learn/combine-and-or/');
  await page.getByText('Reveal the truth table', { exact: true }).click();
  const truthRows = page.locator('details').filter({ hasText: 'Reveal the truth table' }).locator('tbody tr');
  await expect(truthRows).toHaveCount(4);
  expect(await truthRows.last().locator('td').allTextContents()).toEqual(['true', 'true', 'true', 'true']);
});

test('booking boundary and diff evidence agree with the shared contract', async ({ page }) => {
  await page.goto('learn/last-available-seat/');
  const cases = page.locator('[data-compare]');
  for (const count of [0, 1, 2]) {
    await cases.nth(count).click();
    await expect(page.locator('[data-seat][data-free]')).toHaveCount(count);
    await expect(page.locator('[data-case-row][data-selected]')).toContainText(count ? 'Accepted' : 'Declined');
  }

  await page.goto('learn/read-the-diff/');
  await expect(page.locator('.booking-evidence [data-test-status="fail"]')).toHaveCount(1);
  await expect(page.locator('.booking-evidence [data-test-status="pass"]')).toHaveCount(5);
  await expect(page.locator('.booking-evidence pre')).toContainText('node examples/booking/booking.test.mjs before');
});

test('mobile Persian and reduced motion keep content and diagrams usable', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const lesson of ['name-inputs-outputs', 'trace-nested-decision', 'read-the-diff', 'build-room-booking-checker']) {
    await page.goto(`fa/learn/${lesson}/`);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('[data-activity]')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
  await page.goto('fa/learn/repeat-until-done/');
  expect(await page.locator('.micro-trace [aria-current="step"]').evaluate((node) => getComputedStyle(node).animationName)).toBe('none');
});

test('guide explanations and practice evidence remain available without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('learn/name-inputs-outputs/');
  await page.setViewportSize({ width: 390, height: 760 });
  await expect(page.locator('[data-contents-fallback]')).toBeVisible();
  await expect(page.locator('[data-contents-fallback]')).toHaveAttribute('href', /#curriculum$/);
  await expect(page.locator('[data-activity]')).toBeHidden();
  await page.getByText('Reveal the explanation', { exact: true }).click();
  await expect(page.getByText('The student supplies the time.', { exact: true })).toBeVisible();
  await page.getByText('Check your work', { exact: true }).click();
  await expect(page.locator('[data-learner-task] details p')).toBeVisible();
  await context.close();
});

test('lesson curriculum opens as a modal overlay and unlocks micro-guides progressively', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('fa/learn/describe-the-problem/');

  const trigger = page.getByRole('button', { name: 'برنامهٔ درسی', exact: true });
  const modal = page.getByRole('dialog', { name: 'برنامهٔ درسی' });
  await expect(trigger).toBeVisible();
  await trigger.click();
  await expect(modal).toBeVisible();
  await expect(modal.getByRole('button', { name: 'بستن' })).toBeFocused();
  await expect(modal.locator('progress')).toHaveAttribute('value', '0');
  await expect(modal.locator('a[aria-current="page"]')).toBeVisible();
  // Only the first micro-guide is unlocked before passing it.
  await expect(modal.locator('.lesson-row a:visible')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(modal).toBeHidden();
  await expect(trigger).toBeFocused();

  // Completing the first micro-guide unlocks the next one.
  await page.locator('[data-compare]').first().click();
  await page.locator('[data-wizard-next]').click();
  await page.locator('[data-wizard-next]').click();
  await page.getByRole('checkbox').check();
  await trigger.click();
  await expect(modal.locator('progress')).toHaveAttribute('value', '1');
  await expect(modal.locator('.lesson-row a:visible')).toHaveCount(2);
  await expect(modal.locator('.curriculum-modal-footer a[href$="#curriculum"]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(modal).toBeHidden();
});

test('home cards and the guided sequence work with the keyboard and without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL, viewport: { width: 320, height: 760 } });
  try {
    const page = await context.newPage();
    for (const [url, start] of [['./', 'Start learning'], ['tr/', 'Öğrenmeye başla'], ['fa/', 'شروع یادگیری']]) {
      await page.goto(url);
      await expect(page.getByRole('searchbox')).toHaveCount(0);
      await expect(page.getByRole('link', { name: start })).toHaveAttribute('href', /learn\/first-decision\/$/);
      const card = page.locator('.topic-list-root > li > details').first();
      await expect(card).not.toHaveAttribute('open');
      await card.locator('summary').first().press('Enter');
      await expect(card.getByRole('link').first()).toBeVisible();
      const pilot = page.locator('.pilot-path');
      await expect(pilot).not.toHaveAttribute('open');
      await pilot.locator('summary').press('Space');
      await expect(pilot.getByRole('link').first()).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
  } finally {
    await context.close();
  }
});

test('lesson wizard steps keep one section in view and next lesson link remains usable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 760 });
  await page.goto('fa/learn/build-room-booking-checker/');
  await expect(page.locator('[data-wizard-step="0"]')).toBeVisible();
  await expect(page.locator('[data-wizard-step="1"]')).toBeHidden();
  await expect(page.locator('[data-wizard-step="2"]')).toBeHidden();
  await expect(page.locator('[data-micro-visual="compare"]')).toBeVisible();
  await expect(page.locator('[data-wizard-next]')).toBeDisabled();
  await page.locator('[data-compare]').first().click();
  await expect(page.locator('[data-wizard-next]')).toBeEnabled();
  await page.locator('[data-wizard-next]').click();
  await expect(page.locator('#task-title')).toBeVisible();
  await expect(page.getByRole('button', { name: 'منو' })).toBeInViewport();
  await page.locator('[data-wizard-next]').click();
  await page.locator('.lesson-navigation a').last().click();
  await expect(page).toHaveURL(/learn\/extend-booking-checker-capacity-and-invalid-guard\/$/);
});

test('localized curriculum search opens matches and restores topics when cleared', async ({ page }) => {
  for (const [prefix, query] of [['', 'last available seat'], ['tr/', 'son boş koltuğu'], ['fa/', 'آخرين صندلي']]) {
    await page.goto(prefix || './');
    const search = page.getByRole('searchbox');
    const curriculum = page.locator('.home-curriculum > .topic-list-root');
    const firstTopic = curriculum.locator(':scope > li > details').first();
    await firstTopic.locator(':scope > summary').click();
    await search.fill(query);
    await expect(curriculum.getByRole('link')).toHaveCount(1);
    await expect(curriculum.getByRole('link')).toHaveAttribute('href', /last-available-seat\/$/);
    await search.fill('zzzxxyy');
    await expect(curriculum.getByRole('link')).toHaveCount(0);
    await expect(page.locator('[data-curriculum-search] [role="status"]')).not.toBeEmpty();
    await search.press('Escape');
    await expect(firstTopic).toHaveAttribute('open');
    await expect(curriculum.locator(':scope > li > details[open]')).toHaveCount(1);
  }
});

test('the homepage offers the first unfinished lesson in the selected language', async ({ page, context }) => {
  await page.goto('learn/describe-the-problem/');
  await page.locator('[data-compare]').first().click();
  await page.locator('[data-wizard-next]').click();
  await page.locator('[data-wizard-next]').click();
  await page.getByRole('checkbox').check();
  const home = await context.newPage();
  await home.goto('fa/');
  const resume = home.getByRole('link', { name: /ادامهٔ یادگیری/ });
  await expect(resume).toHaveAttribute('href', /fa\/learn\/spot-missing-rule\/$/);
  await page.getByRole('checkbox').uncheck();
  await expect(resume).toBeHidden();
  await expect(home.getByRole('link', { name: 'شروع یادگیری' })).toBeVisible();
});

test('phone navigation is reachable and leaves content and lesson anchors unobstructed', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('fa/learn/first-decision/');
  await expect(page.locator('footer')).toHaveCount(0);
  const bar = page.getByRole('navigation', { name: 'پیمایش اصلی' });
  const curriculum = bar.getByRole('button', { name: 'برنامهٔ درسی' });
  await expect(curriculum).toHaveAttribute('aria-expanded', 'false');
  await expect(bar).toBeInViewport();
  const target = (await curriculum.boundingBox())!;
  expect(target.height).toBeGreaterThanOrEqual(44);
  await curriculum.click();
  const drawer = page.getByRole('dialog', { name: 'برنامهٔ درسی' });
  await expect(drawer).toBeVisible();
  await expect(drawer.locator('[aria-current="page"]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(curriculum).toBeFocused();
  await bar.getByRole('link', { name: 'صفحهٔ اصلی دوره' }).click();
  await bar.getByRole('link', { name: 'برنامهٔ درسی' }).click();
  await expect(page).toHaveURL(/fa\/#curriculum$/);
  await expect(page.locator('#curriculum')).toBeFocused();
  await bar.getByRole('link', { name: 'تنظیمات' }).click();
  await expect(page).toHaveURL(/fa\/settings\/$/);
  await expect(bar.getByRole('link', { name: 'تنظیمات' })).toHaveAttribute('aria-current', 'page');
  await page.keyboard.press('End');
  await expect.poll(() => bar.evaluate((nav) => {
    const main = document.querySelector('main')?.getBoundingClientRect();
    return !!main && main.height > 0 && main.bottom <= nav.getBoundingClientRect().top + 1;
  })).toBe(true);
  await page.getByRole('button', { name: 'منو', exact: true }).click();
  await expect(page.locator('#site-menu .pwa-controls summary')).toBeInViewport();
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 1024, height: 720 });
  await expect(bar).toBeHidden();
});

test('new guides show the matching activity and a separate retrieval score', async ({ page }) => {
  await page.goto('learn/guard-against-blocked-step/');
  await page.locator('[data-compare]').nth(1).click();
  await expect(page.locator('[data-case-row][data-selected]')).toContainText('no slip printed');

  await page.goto('learn/count-passes-with-loop-table/');
  await expect(page.locator('[data-step-state]').first()).toContainText('5 papers');
  await page.getByRole('button', { name: 'Next step' }).click();
  await expect(page.locator('[data-step-state]').nth(1)).toContainText('3 remain');

  await page.goto('learn/spot-missing-rule/');
  await page.locator('[data-compare]').first().click();
  await page.locator('[data-wizard-next]').click();
  await page.locator('[data-wizard-next]').click();
  const check = page.locator('[data-assessment]');
  await expect(check.locator('[data-assessment-answer]')).not.toHaveAttribute('open');
  await check.locator('input[value="b"]').check();
  await check.getByRole('button', { name: 'Check answers' }).click();
  await expect(check.locator('[data-assessment-score]')).toHaveText('1 of 1 points.');
  await expect(check.locator('[data-assessment-answer]')).toHaveAttribute('open');
  await expect(page.locator('input[data-lesson]')).not.toBeChecked();
});

test('Persian micro-exams grade native radio choices and link to lesson review', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto('fa/');
  await page.getByRole('link', { name: 'آزمون‌های کوتاه' }).click();
  await expect(page).toHaveURL(/fa\/micro-exams\/$/);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  const exam = page.locator('[data-assessment]').first();
  const questions = exam.locator('[data-assessment-question]');
  let total = 0;
  for (const question of await questions.all()) {
    const correct = await question.getAttribute('data-correct-option');
    total += Number(await question.getAttribute('data-points'));
    await question.locator(`input[value="${correct}"]`).check();
  }
  await exam.getByRole('button', { name: 'بررسی پاسخ‌ها' }).click();
  const score = new Intl.NumberFormat('fa').format(total);
  await expect(exam.locator('[data-assessment-score]')).toHaveText(`${score} از ${score} امتیاز.`);
  await expect(exam.locator('[data-assessment-answer]').first().getByRole('link')).toHaveAttribute('href', /fa\/learn\/spot-missing-rule\/$/);
  await questions.first().locator('input[value="opt-a"]').check();
  await expect(exam.locator('[data-assessment-score]')).toBeEmpty();
  await expect(questions.first().locator('details')).not.toHaveAttribute('open');
});

test('Turkish micro-exam worked answers are readable without scripts', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto('tr/micro-exams/');
    await expect(page.getByRole('heading', { name: 'Mini sınavlar' })).toBeVisible();
    const question = page.locator('[data-assessment-question]').first();
    await question.getByText('Yanıtı ve gerekçesini göster', { exact: true }).press('Enter');
    await expect(question.getByText('Doğru yanıt', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Yanıtları kontrol et' })).toHaveCount(0);
  } finally {
    await context.close();
  }
});

test('new activities use their own categories, range, and trace state', async ({ page }) => {
  await page.goto('learn/compare-list-vs-map-lookup/');
  const selects = page.locator('[data-classify] select');
  await expect(selects.first().locator('option').nth(1)).toHaveText('Ordered list');
  await selects.nth(0).selectOption({ label: 'Ordered list' });
  await selects.nth(1).selectOption({ label: 'Key-value map' });
  await selects.nth(2).selectOption({ label: 'Ordered list' });
  await page.getByRole('button', { name: 'Check your choices' }).click();
  await expect(page.locator('[data-bin="output"] li')).toHaveCount(1);

  await page.goto('learn/test-upper-and-lower-capacity-limits/');
  await page.getByRole('button', { name: 'groupSize = 13 (MAX_CAPACITY + 1)', exact: true }).click();
  await expect(page.locator('[data-boundaries] [data-selected]')).toHaveText('13');
  await expect(page.locator('[data-boundaries] [data-fits="true"]')).toHaveText(['1', '12']);
  await expect(page.locator('[data-outcome]')).toContainText('false');

  await page.goto('learn/diagnose-off-by-one-loop-error/');
  await page.getByRole('button', { name: 'Next step' }).press('Enter');
  await expect(page.locator('[aria-current="step"] [data-step-state]')).toContainText('score becomes 2');
  await page.getByRole('button', { name: 'Next step' }).press('Enter');
  await expect(page.locator('[aria-current="step"] [data-step-state]')).toContainText('Index 2');
});

test('late-module Persian exams and downloadable fixture cases use the Pages base path', async ({ page, request }) => {
  await page.goto('fa/micro-exams/');
  await expect(page.locator('[data-assessment]')).toHaveCount(14);
  await page.locator('a[href="#practice-projects"]').press('Enter');
  const projects = page.locator('#practice-projects');
  await projects.locator('summary').first().press('Enter');
  const exam = projects.locator('[data-assessment]').last();
  await expect(exam).toBeVisible();
  await expect(exam.locator('[data-assessment-question]')).toHaveCount(4);

  await page.goto('fa/learn/build-attendance-eligibility-checker/');
  await page.getByText('دریافت حالت‌های آزمون مشترک', { exact: true }).press('Enter');
  const link = page.locator('a[download][href$="/fixture-attendance-eligibility.json"]');
  await expect(link).toBeVisible();
  const url = new URL((await link.getAttribute('href'))!, page.url());
  const response = await request.get(url.toString());
  expect(response.ok()).toBe(true);
  expect(await response.json()).toMatchObject({
    fixtureId: 'fixture-attendance-eligibility',
    lessonIds: expect.arrayContaining(['build-attendance-eligibility-checker']),
  });
});
