import { invoke, isTauri } from '@tauri-apps/api/core';

type View = { id: string; path: string; time: number };
const preference = 'ngc-native-analytics-choice';
const client = 'ngc-native-analytics-client';
const queue = 'ngc-native-analytics-queue';
const maxAge = 48 * 60 * 60 * 1000;
const maxQueue = 80;

const randomId = () => [...crypto.getRandomValues(new Uint8Array(16))]
  .map((byte) => byte.toString(16).padStart(2, '0')).join('');

async function initializeAnalytics() {
  if (!isTauri() || !(await invoke<{ analytics: boolean }>('native_info')).analytics) return;
  const panel = document.querySelector<HTMLElement>('[data-native-analytics]');
  const status = panel?.querySelector<HTMLElement>('[role="status"]');
  const allow = panel?.querySelector<HTMLButtonElement>('[data-native-analytics-allow]');
  const withdraw = panel?.querySelector<HTMLButtonElement>('[data-native-analytics-withdraw]');
  const path = document.body.dataset.nativeAnalyticsPath;
  const store = window.localStorage;
  let flushing = false;
  let recorded = false;
  let storageFailed = false;

  function consent() {
    if (storageFailed) return false;
    try {
      return store.getItem(preference) === 'granted';
    } catch {
      storageFailed = true;
      return false;
    }
  }

  function readQueue(): View[] {
    const cutoff = Date.now() - maxAge;
    try {
      const saved: unknown = JSON.parse(store.getItem(queue) ?? '[]');
      return Array.isArray(saved)
        ? saved.filter((item) => item && typeof item.id === 'string'
          && typeof item.path === 'string' && typeof item.time === 'number'
          && item.time >= cutoff && item.time <= Date.now())
        : [];
    } catch {
      return [];
    }
  }

  function render() {
    const allowed = consent();
    if (status) status.textContent = status.dataset[storageFailed ? 'unavailable' : allowed ? 'granted' : 'denied'] ?? '';
    if (allow) allow.disabled = allowed;
    if (withdraw) withdraw.disabled = !allowed;
  }

  function record() {
    if (recorded || !path || location.search || location.hash
        || document.visibilityState !== 'visible' || !consent()) return;
    try {
      const views = readQueue();
      views.push({ id: randomId(), path, time: Date.now() });
      store.setItem(queue, JSON.stringify(views.slice(-maxQueue)));
      recorded = true;
    } catch {
      storageFailed = true;
    }
  }

  async function flush() {
    if (!navigator.onLine || flushing || !consent()) return;
    flushing = true;
    try {
      const views = readQueue();
      if (!views.length) {
        store.removeItem(queue);
        return;
      }
      const id = store.getItem(client) ?? randomId();
      store.setItem(client, id);
      const sent = views.slice(0, 10);
      await invoke('native_analytics_send', { batch: { clientId: id, views: sent } });
      if (!consent()) return;
      const confirmed = new Set(sent.map((view) => view.id));
      store.setItem(queue, JSON.stringify(readQueue().filter((view) => !confirmed.has(view.id))));
    } catch {
      // An unacknowledged batch stays queued until the next retry or expiry.
    } finally {
      flushing = false;
    }
  }

  function choose(allowAnalytics: boolean) {
    storageFailed = false;
    try {
      if (!allowAnalytics) {
        store.removeItem(queue);
        store.removeItem(client);
      }
      store.setItem(preference, allowAnalytics ? 'granted' : 'denied');
    } catch {
      storageFailed = true;
      try { store.removeItem(preference); } catch { /* Storage is unavailable. */ }
    }
    render();
    if (allowAnalytics) void flush();
  }

  allow?.addEventListener('click', () => choose(true));
  withdraw?.addEventListener('click', () => choose(false));
  if (panel) panel.hidden = false;
  render();
  record();
  void flush();

  addEventListener('online', () => void flush());
  addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    recorded = false;
    record();
    void flush();
  });
  addEventListener('storage', (event) => {
    if (event.key === preference || event.key === null) render();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    record();
    void flush();
  });
  setInterval(() => void flush(), 60_000);
}

void initializeAnalytics().catch(() => {
  // Analytics unavailable leaves the course usable and unmeasured.
});
