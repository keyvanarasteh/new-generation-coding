import { invoke, isTauri } from '@tauri-apps/api/core';
import { check, type Update } from '@tauri-apps/plugin-updater';
import { relaunch } from '@tauri-apps/plugin-process';

type NativeInfo = { version: string; platform: string; updater: boolean };
type UpdateState = { attempted: number; checked: number; available: boolean };

const updateInterval = 6 * 60 * 60 * 1000;
const retryInterval = 5 * 60 * 1000;
const reconnectInterval = 10 * 1000;

const elapsedSince = (time: number, interval: number) => {
  const elapsed = Date.now() - time;
  return elapsed < 0 || elapsed >= interval;
};

async function initialize() {
  if (!isTauri()) return;

  const info = await invoke<NativeInfo>('native_info');
  const notice = document.querySelector<HTMLElement>('[data-native-notice]');
  const settings = document.querySelector<HTMLElement>('[data-native-settings]');
  const key = `ngc-native-update:${info.version}`;
  let state: UpdateState = { attempted: 0, checked: 0, available: false };
  if (info.updater) {
    try {
      const previous = JSON.parse(sessionStorage.getItem(key) ?? 'null');
      if (typeof previous?.attempted === 'number' && typeof previous?.checked === 'number'
          && typeof previous?.available === 'boolean') state = previous;
    } catch {
      // An unavailable session store leaves update checks active for this page.
    }
  }

  function store(changes: Partial<UpdateState>) {
    state = { ...state, ...changes };
    try {
      sessionStorage.setItem(key, JSON.stringify(state));
    } catch {
      // The in-memory state still throttles checks during this visit.
    }
    if (notice) notice.hidden = !state.available;
  }

  if (notice) notice.hidden = !info.updater || !state.available;
  let busy = false;
  let pending: Update | null = null;

  async function refresh(manual: boolean, reconnect = false) {
    if (busy) return;
    if (!manual && (!navigator.onLine
        || !elapsedSince(state.attempted, reconnect ? reconnectInterval : retryInterval)
        || (!reconnect && !elapsedSince(state.checked, updateInterval)))) return;

    const button = settings?.querySelector<HTMLButtonElement>('[data-native-check]');
    const install = settings?.querySelector<HTMLButtonElement>('[data-native-install]');
    const status = settings?.querySelector<HTMLElement>('[data-native-status]');
    const show = (message: string) => {
      if (status) status.textContent = status.dataset[message] ?? '';
    };

    busy = true;
    store({ attempted: Date.now() });
    if (manual && button) button.disabled = true;
    if (manual) show('checking');
    try {
      const update = await check({ timeout: 10_000 });
      const previous = pending;
      pending = settings ? update : null;
      store({ checked: Date.now(), available: Boolean(update) });
      if (install) install.hidden = !pending;
      if (manual || update) show(update ? 'available' : 'current');
      if (previous) await previous.close();
      if (!settings && update) await update.close();
    } catch {
      if (manual) show('failed');
    } finally {
      busy = false;
      if (button) button.disabled = false;
    }
  }

  if (settings) {
    const version = settings.querySelector<HTMLElement>('[data-native-version]')!;
    version.querySelector('bdi')!.textContent = info.version;
    version.hidden = false;
    const mobile = info.platform === 'ios' || info.platform === 'android';
    settings.querySelector<HTMLElement>('[data-native-mobile]')!.hidden = !mobile;
    settings.querySelector<HTMLElement>('[data-native-unavailable]')!.hidden = mobile || info.updater;
  }
  if (!info.updater) return;

  if (settings) {
    const checkButton = settings.querySelector<HTMLButtonElement>('[data-native-check]')!;
    const installButton = settings.querySelector<HTMLButtonElement>('[data-native-install]')!;
    const status = settings.querySelector<HTMLElement>('[data-native-status]')!;

    checkButton.hidden = false;
    checkButton.addEventListener('click', () => void refresh(true));
    installButton.addEventListener('click', async () => {
      if (!pending || busy) return;
      busy = true;
      checkButton.disabled = true;
      installButton.disabled = true;
      status.textContent = status.dataset.installing ?? '';
      try {
        await pending.downloadAndInstall();
        await relaunch();
      } catch {
        status.textContent = status.dataset.failed ?? '';
        busy = false;
        checkButton.disabled = false;
        installButton.disabled = false;
      }
    });
  }

  addEventListener('online', () => void refresh(false, true));
  addEventListener('pageshow', () => void refresh(false));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void refresh(false);
  });
  setInterval(() => void refresh(false), retryInterval);

  if (settings && state.available && navigator.onLine) await refresh(true);
  else await refresh(false);
}

void initialize().catch(() => {
  // Failed background checks never interrupt offline lesson navigation.
});
