import { expect, test, type Page } from '@playwright/test';

const id = 'G-NGCTEST42';
const tag = /https:\/\/www\.googletagmanager\.com\/gtag\/js/;
const collect = 'https://www.google-analytics.com/g/collect';
const googleAnalytics = /https:\/\/[^/]*(?:googletagmanager|google-analytics|doubleclick)\.(?:com|net)\//;
const mockedTag = `
  const queue = window.dataLayer;
  const push = queue.push;
  // Like the real tag, \`js\` sends a view of its own unless global settings forbid it.
  let automaticView = true;
  queue.push = function (...entries) {
    for (const entry of entries) {
      if (entry[0] === 'set' && entry[1].send_page_view === false) automaticView = false;
      if (entry[0] === 'js' && automaticView) fetch('${collect}?automatic=1', { mode: 'no-cors' });
      if (entry[0] === 'event' && entry[1] === 'page_view' && !window['ga-disable-${id}']) {
        fetch('${collect}?' + new URLSearchParams(entry[2]), { mode: 'no-cors' });
      }
    }
    return push.apply(this, entries);
  };
`;

// Stands in for a loaded tag emitting an event on its own.
const tagSendsAgain = (page: Page) => page.evaluate(() => {
  (window as unknown as { dataLayer: unknown[] }).dataLayer.push(['event', 'page_view', {}]);
});
const restoreFromHistory = (page: Page) => page.evaluate(() => {
  dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
});

test.describe('configured GA4 fixture', () => {
  test.skip(!process.env.TEST_DIST_DIR, 'Run with the configured analytics fixture build.');

  test('measurement waits for explicit consent and sends only the canonical localized page', async ({ context, page, baseURL }) => {
    const requests: string[] = [];
    await context.route(googleAnalytics, async (route) => {
      requests.push(route.request().url());
      if (tag.test(route.request().url())) {
        expect(route.request().headers().referer).toBeUndefined();
        await route.fulfill({ contentType: 'application/javascript', body: mockedTag });
      } else await route.fulfill({ status: 204 });
    });

    await page.goto('./');
    await expect(page.getByRole('heading', { name: 'Optional analytics' })).toBeVisible();
    expect(requests).toEqual([]);
    await page.getByRole('button', { name: 'Decline analytics' }).click();
    await page.goto('learn/first-decision/');
    await expect(page.getByRole('heading', { name: 'Optional analytics' })).toBeHidden();
    expect(requests).toEqual([]);

    await page.goto('settings/');
    await expect(page.getByRole('status').filter({ hasText: 'Analytics are off in this browser.' })).toBeVisible();
    await page.getByRole('button', { name: 'Allow analytics' }).click();
    expect(requests).toEqual([]);

    const lesson = 'fa/learn/first-decision/';
    await page.goto(lesson, { referer: new URL('feedback/?private=referral#private', baseURL).href });
    await expect.poll(() => requests.length).toBe(2);
    const view = new URL(requests[1]);
    expect(view.origin + view.pathname).toBe(collect);
    expect(Object.fromEntries(view.searchParams)).toEqual({
      page_location: new URL(lesson, baseURL).href,
      page_referrer: 'about:blank',
      page_title: 'New Generation Coding',
      language: 'fa',
      ignore_referrer: 'true',
      send_to: id,
    });
    const commands = await page.evaluate(() =>
      (window as Window & { dataLayer: IArguments[] }).dataLayer.map(entry => Array.from(entry)));
    expect(commands[0]).toEqual(['consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    }]);
    expect(commands[1]).toEqual(['consent', 'update', {
      analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    }]);
    const settings = expect.objectContaining({
      page_location: new URL(lesson, baseURL).href,
      send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_prefix: 'ngcga',
    });
    expect(commands[2]).toEqual(['set', settings]);
    expect(commands[3][0]).toBe('js');
    expect(commands[4]).toEqual(['config', id, settings]);

    for (const path of ['fa/feedback/', 'tr/legal/privacy/', 'fa/offline/', 'tr/learn/first-decision/?private=secret#fragment']) {
      await page.goto(path);
      await expect(page.locator('script[src*="googletagmanager.com"]')).toHaveCount(0);
    }
    expect(requests).toHaveLength(2);
  });

  test('withdrawal clears only course analytics cookies and stops an open or pending tag', async ({ context, page, baseURL }) => {
    let pageViews = 0;
    let holdTag = false;
    let releaseTag = () => {};
    let pendingRequests = 0;
    const release = new Promise<void>(resolve => { releaseTag = resolve; });
    await context.route(googleAnalytics, async route => {
      if (tag.test(route.request().url())) {
        if (holdTag) {
          pendingRequests++;
          await release;
        }
        await route.fulfill({ contentType: 'application/javascript', body: mockedTag });
      } else {
        pageViews++;
        await route.fulfill({ status: 204 });
      }
    });

    // A loopback address cannot hold a domain cookie, so record the expiry writes instead.
    await context.addInitScript(() => {
      const native = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie')!;
      const writes: string[] = [];
      Object.assign(window, { cookieWrites: writes });
      Object.defineProperty(document, 'cookie', {
        get: () => native.get!.call(document),
        set: (value: string) => { writes.push(value); native.set!.call(document, value); },
      });
    });
    await page.goto('./');
    await page.getByRole('button', { name: 'Allow analytics' }).click();
    await expect.poll(() => pageViews).toBe(1);
    const path = new URL(baseURL!).pathname;
    await page.evaluate(coursePath => {
      document.cookie = `ngcga_ga=test; Path=${coursePath}`;
      document.cookie = `ngcga_ga_NGCTEST42=test; Path=${coursePath}`;
      document.cookie = `another_site=test; Path=${coursePath}`;
    }, path);

    holdTag = true;
    const pending = await context.newPage();
    await pending.goto('tr/learn/first-decision/', { waitUntil: 'domcontentloaded' });
    await expect.poll(() => pendingRequests).toBe(1);
    const settings = await context.newPage();
    await settings.goto('settings/');
    await settings.getByRole('button', { name: 'Turn off analytics' }).click();
    for (const tab of [page, pending]) await expect(tab.locator('script[src*="googletagmanager.com"]')).toHaveCount(0);
    releaseTag();
    await pending.waitForLoadState();
    // Whichever tab reacts first expires the cookie, so combine the writes of every open tab.
    const writes = (await Promise.all([page, pending, settings].map(tab =>
      tab.evaluate(() => (window as Window & { cookieWrites?: string[] }).cookieWrites ?? [])))).flat();
    for (const name of ['ngcga_ga', 'ngcga_ga_NGCTEST42']) {
      const expiry = `${name}=; Max-Age=0; Path=${path}; SameSite=Lax`;
      expect(writes).toContain(expiry);
      expect(writes).toContain(`${expiry}; Domain=${new URL(baseURL!).hostname}`);
    }
    // The tag already ran in this tab. It must stay disabled even though its script is gone.
    await tagSendsAgain(page);
    await page.waitForTimeout(500);
    const cookies = await context.cookies(baseURL);
    expect(cookies.map(cookie => cookie.name)).toEqual(['another_site']);
    await settings.reload();
    await expect(settings.getByText('Analytics are off in this browser.', { exact: true })).toBeVisible();
    expect(pageViews).toBe(1);
  });

  test('open tabs follow a grant and a return through history counts again', async ({ context, page }) => {
    const views: string[] = [];
    let failTag = false;
    await context.route(googleAnalytics, async route => {
      const url = new URL(route.request().url());
      if (tag.test(url.href)) {
        if (failTag) await route.abort();
        else await route.fulfill({ contentType: 'application/javascript', body: mockedTag });
      } else {
        views.push(new URL(url.searchParams.get('page_location')!).pathname);
        await route.fulfill({ status: 204 });
      }
    });
    const lesson = '/new-generation-coding/learn/first-decision/';
    await page.goto('learn/first-decision/');
    const settings = await context.newPage();
    await settings.goto('settings/');
    await settings.getByRole('button', { name: 'Allow analytics' }).click();
    await expect.poll(() => views).toEqual([lesson]);
    await expect(page.getByRole('heading', { name: 'Optional analytics' })).toBeHidden();

    await restoreFromHistory(page);
    await expect.poll(() => views).toEqual([lesson, lesson]);

    await settings.getByRole('button', { name: 'Turn off analytics' }).click();
    await expect(page.locator('script[src*="googletagmanager.com"]')).toHaveCount(0);
    await restoreFromHistory(page);
    await page.waitForTimeout(500);
    expect(views).toHaveLength(2);

    const disabled = () => page.evaluate(() => (window as unknown as Record<string, boolean>)['ga-disable-G-NGCTEST42']);
    expect(await disabled()).toBe(true);

    // Allowing again does not recount the visit that was already measured.
    await settings.getByRole('button', { name: 'Allow analytics' }).click();
    await expect.poll(disabled).toBe(false);
    expect(views).toHaveLength(2);
    await restoreFromHistory(page);
    await expect.poll(() => views.length).toBe(3);

    failTag = true;
    const retried = await context.newPage();
    await retried.goto('learn/first-decision/');
    await expect(retried.locator('script[src*="googletagmanager.com"]')).toHaveCount(0);
    failTag = false;
    await retried.evaluate(() => dispatchEvent(new Event('online')));
    await expect.poll(() => views.length).toBe(4);
  });

  test('unavailable browser storage and a mismatched origin fail closed', async ({ page, baseURL }) => {
    const requests: string[] = [];
    await page.route(googleAnalytics, async route => {
      requests.push(route.request().url());
      await route.abort();
    });
    await page.addInitScript(() => {
      Storage.prototype.setItem = () => { throw new DOMException('Blocked', 'SecurityError'); };
    });
    await page.goto('settings/');
    await page.getByRole('button', { name: 'Allow analytics' }).click();
    await expect(page.getByText('The browser could not save your choice.', { exact: false })).toBeVisible();
    const differentOrigin = new URL(baseURL!);
    differentOrigin.hostname = 'localhost';
    await page.goto(differentOrigin.href);
    await expect(page.getByRole('heading', { name: 'Optional analytics' })).toBeHidden();
    expect(requests).toEqual([]);
  });

  test('offline reading does not queue a view for reconnection', async ({ context, page }) => {
    const requests: string[] = [];
    await context.route(googleAnalytics, async route => {
      requests.push(route.request().url());
      await route.abort();
    });
    await page.goto('settings/');
    await page.getByRole('button', { name: 'Allow analytics' }).click();
    await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)), { timeout: 25_000 }).toBe(true);

    await context.setOffline(true);
    await page.goto('tr/learn/first-decision/');
    await page.locator('[data-trace-next]').click();
    await page.locator('[data-wizard-next]').click();
    await page.locator('[data-wizard-next]').click();
    await page.getByRole('checkbox').check();
    await context.setOffline(false);
    await expect(page.getByRole('checkbox')).toBeChecked();
    await expect(page.locator('script[src*="googletagmanager.com"]')).toHaveCount(0);
    expect(requests).toEqual([]);
  });
});
