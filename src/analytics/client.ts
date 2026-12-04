type Preference = 'granted' | 'denied' | 'unset' | 'unavailable';

const denied = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
};
const cookiePrefix = 'ngcga';

type GoogleWindow = Window & {
  dataLayer?: IArguments[];
  [key: `ga-disable-${string}`]: boolean | undefined;
};

export function initializeAnalytics(panel: HTMLElement) {
  const { id, origin, page, base, locale } = panel.dataset;
  const allow = panel.querySelector<HTMLButtonElement>('[data-analytics-allow]');
  const deny = panel.querySelector<HTMLButtonElement>('[data-analytics-deny]');
  const status = panel.querySelector<HTMLElement>('[data-analytics-status]');
  if (!id || origin !== location.origin || !base || !locale || !allow || !deny || !status) return;

  const key = `ngc-analytics:${base}:v1`;
  const google = window as GoogleWindow;
  const disableKey = `ga-disable-${id}` as const;
  let script: HTMLScriptElement | undefined;
  let queuedCommands: IArguments[] | undefined;
  let initialized = false;
  let storageFailed = false;
  let loadFailed = false;

  function preference(): Preference {
    if (storageFailed) return 'unavailable';
    try {
      const saved = localStorage.getItem(key);
      return saved === 'granted' || saved === 'denied' ? saved : 'unset';
    } catch {
      return 'unavailable';
    }
  }

  function clearAnalyticsCookies() {
    const expires = `Max-Age=0; Path=${encodeURI(base!)}; SameSite=Lax`;
    try {
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.trim().split('=', 1)[0];
        if (name !== `${cookiePrefix}_ga` && !name.startsWith(`${cookiePrefix}_ga_`)) continue;
        document.cookie = `${name}=; ${expires}`;
        document.cookie = `${name}=; ${expires}; Domain=${location.hostname}`;
      }
    } catch {
      // Some browser policies block cookie access. The tag stays disabled.
    }
  }

  function stop(removeCookies = true) {
    google[disableKey] = true;
    script?.remove();
    script = undefined;
    if (queuedCommands) queuedCommands.length = 0;
    if (removeCookies) clearAnalyticsCookies();
  }

  function eligibleView() {
    // GA can read campaign parameters from the document URL independently of
    // page_location. Skip these navigations without altering the learner's URL.
    return page && !location.search && !location.hash && navigator.onLine;
  }

  // Commands go to the queue the Google tag reads. It expects `arguments` objects.
  function gtag(..._command: unknown[]) { queuedCommands?.push(arguments); }

  function viewFields() {
    return {
      page_location: page,
      page_referrer: 'about:blank',
      page_title: 'New Generation Coding',
      language: locale,
      ignore_referrer: true,
    };
  }

  function sendView() {
    google[disableKey] = false;
    gtag('event', 'page_view', { ...viewFields(), send_to: id });
  }

  // The tag runs once per document, so a repeated call never counts a visit twice.
  function loadTag() {
    if (!eligibleView() || script || preference() !== 'granted') return;
    if (initialized) {
      // Consent was granted again. This visit has already been counted.
      google[disableKey] = false;
      return;
    }
    loadFailed = false;

    const pending = document.createElement('script');
    script = pending;
    google[disableKey] = false;
    queuedCommands = google.dataLayer ??= [];
    gtag('consent', 'default', denied);

    pending.async = true;
    pending.referrerPolicy = 'no-referrer';
    pending.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id!)}`;
    pending.addEventListener('load', () => {
      if (pending !== script) return;
      if (preference() !== 'granted' || !eligibleView()) {
        stop();
        return;
      }
      initialized = true;
      const settings = {
        ...viewFields(),
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        cookie_prefix: cookiePrefix,
        cookie_path: base,
        cookie_domain: location.hostname,
      };
      gtag('consent', 'update', { ...denied, analytics_storage: 'granted' });
      // The tag configures itself on `js` and then ignores a repeated `config`.
      // Global settings must come first, or it sends its own view and root cookies.
      gtag('set', settings);
      gtag('js', new Date());
      gtag('config', id, settings);
      sendView();
    }, { once: true });
    // A failed request must not block a later attempt.
    pending.addEventListener('error', () => {
      pending.remove();
      if (pending !== script) return;
      script = undefined;
      loadFailed = true;
    }, { once: true });
    document.head.append(pending);
  }

  // Record a fresh, storage-backed choice before issuing any Google commands.
  function choose(value: 'granted' | 'denied') {
    storageFailed = false;
    try {
      localStorage.setItem(key, value);
    } catch {
      storageFailed = true;
      // A rejected write must not leave an earlier grant for the next page.
      try {
        localStorage.removeItem(key);
      } catch {
        // Storage is fully blocked, so no saved grant can be read either.
      }
    }
    const current = preference();
    if (current === 'granted') loadTag();
    else stop();
    render(current);
    if (panel.hidden) document.getElementById('main')?.focus({ preventScroll: true });
  }

  function render(current: Preference) {
    if (!allow || !deny || !status) return;
    panel.hidden = Boolean(page) && current !== 'unset' && current !== 'unavailable';
    allow.disabled = current === 'granted';
    deny.disabled = current === 'denied';
    status.textContent = page && current === 'unset' ? '' : status.dataset[current] ?? '';
  }

  function synchronize() {
    const current = preference();
    if (current === 'granted') loadTag();
    else stop();
    render(current);
  }

  allow.addEventListener('click', () => choose('granted'));
  deny.addEventListener('click', () => choose('denied'));
  addEventListener('storage', (event) => {
    if (event.key !== key && event.key !== null) return;
    // A choice another tab could save replaces this tab's failed write.
    storageFailed = false;
    synchronize();
  });
  addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    const counted = initialized;
    synchronize();
    // Returning with Back or Forward is a new visit.
    if (counted && preference() === 'granted' && eligibleView()) sendView();
  });
  addEventListener('offline', () => stop(false));
  // Retry only a request that failed. Pages opened offline are not replayed.
  addEventListener('online', () => {
    if (loadFailed) loadTag();
  });
  synchronize();
}
