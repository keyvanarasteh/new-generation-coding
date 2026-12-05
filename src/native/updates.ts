import { invoke, isTauri } from '@tauri-apps/api/core';
import { check, type Update } from '@tauri-apps/plugin-updater';
import { relaunch } from '@tauri-apps/plugin-process';

type NativeInfo = { version: string; platform: string; updater: boolean };

const checkedKey = 'ngc-native-update-checked';
const availableKey = 'ngc-native-update-available';

async function initialize() {
  if (!isTauri()) return;

  const info = await invoke<NativeInfo>('native_info');
  const notice = document.querySelector<HTMLElement>('[data-native-notice]');
  const settings = document.querySelector<HTMLElement>('[data-native-settings]');

  if (notice && info.updater) {
    notice.hidden = sessionStorage.getItem(availableKey) !== info.version;
  }

  if (!settings) {
    if (!info.updater || sessionStorage.getItem(checkedKey) === info.version) return;
    const update = await check({ timeout: 10_000 });
    sessionStorage.setItem(checkedKey, info.version);
    if (update) {
      sessionStorage.setItem(availableKey, info.version);
      if (notice) notice.hidden = false;
      await update.close();
    }
    return;
  }

  const version = settings.querySelector<HTMLElement>('[data-native-version]')!;
  version.querySelector('bdi')!.textContent = info.version;
  version.hidden = false;
  const mobile = info.platform === 'ios' || info.platform === 'android';
  settings.querySelector<HTMLElement>('[data-native-mobile]')!.hidden = !mobile;
  settings.querySelector<HTMLElement>('[data-native-unavailable]')!.hidden = mobile || info.updater;
  if (!info.updater) return;

  const checkButton = settings.querySelector<HTMLButtonElement>('[data-native-check]')!;
  const installButton = settings.querySelector<HTMLButtonElement>('[data-native-install]')!;
  const status = settings.querySelector<HTMLElement>('[data-native-status]')!;
  const show = (state: string) => { status.textContent = status.dataset[state] ?? ''; };
  let pending: Update | null = null;

  async function checkForUpdate() {
    checkButton.disabled = true;
    installButton.hidden = true;
    show('checking');
    try {
      await pending?.close();
      pending = await check({ timeout: 10_000 });
      if (pending) sessionStorage.setItem(availableKey, info.version);
      else sessionStorage.removeItem(availableKey);
      if (notice) notice.hidden = !pending;
      installButton.hidden = !pending;
      show(pending ? 'available' : 'current');
    } catch {
      show('failed');
    } finally {
      checkButton.disabled = false;
    }
  }

  checkButton.hidden = false;
  checkButton.addEventListener('click', () => void checkForUpdate());
  installButton.addEventListener('click', async () => {
    if (!pending) return;
    checkButton.disabled = true;
    installButton.disabled = true;
    show('installing');
    try {
      await pending.downloadAndInstall();
      await relaunch();
    } catch {
      show('failed');
      checkButton.disabled = false;
      installButton.disabled = false;
    }
  });

  if (sessionStorage.getItem(availableKey) === info.version) await checkForUpdate();
}

void initialize().catch(() => {
  // Failed background checks never interrupt offline lesson navigation.
});
