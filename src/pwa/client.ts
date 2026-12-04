interface InstallPromptEvent extends Event {
  prompt(): Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const controls = document.querySelector<HTMLElement>('[data-course-pwa]');

if (controls) {
  const installButton = controls.querySelector<HTMLButtonElement>('[data-install-app]')!;
  const installHelp = controls.querySelector<HTMLElement>('[data-install-help]')!;
  const installOptions = controls.querySelector<HTMLDetailsElement>('[data-install-options]')!;
  const ready = controls.querySelector<HTMLElement>('[data-offline-ready]')!;
  const connection = controls.querySelector<HTMLElement>('[data-connection-status]')!;
  const notice = controls.querySelector<HTMLElement>('[data-update-notice]')!;
  const updateButton = controls.querySelector<HTMLButtonElement>('[data-apply-update]')!;
  const standalone = matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  const scope = controls.dataset.scope!;

  let prompt: InstallPromptEvent | undefined;
  let reloadRequested = false;
  let lastCheck = Date.now();

  function showConnection() {
    connection.hidden = navigator.onLine;
  }
  showConnection();
  window.addEventListener('online', showConnection);
  window.addEventListener('offline', showConnection);

  if (standalone) installHelp.hidden = true;

  window.addEventListener('beforeinstallprompt', (event) => {
    if (standalone) return;
    event.preventDefault();
    prompt = event as InstallPromptEvent;
    installButton.hidden = false;
    installHelp.hidden = true;
  });
  installButton.addEventListener('click', async () => {
    if (!prompt) return;
    const current = prompt;
    prompt = undefined;
    installButton.hidden = true;
    try {
      installHelp.hidden = (await current.prompt()).outcome === 'accepted';
    } catch {
      installHelp.hidden = false;
    }
  });
  window.addEventListener('appinstalled', () => {
    prompt = undefined;
    installButton.hidden = true;
    installHelp.hidden = true;
    installOptions.open = false;
  });

  if ('serviceWorker' in navigator) {
    const workers = navigator.serviceWorker;
    workers.addEventListener('controllerchange', () => {
      if (reloadRequested) location.reload();
    });

    workers.register(scope + 'sw.js', { scope, updateViaCache: 'none' }).then((registration) => {
      function showUpdate() {
        notice.hidden = !registration.waiting;
        updateButton.disabled = false;
      }
      function observeInstall() {
        const installing = registration.installing;
        installing?.addEventListener('statechange', showUpdate);
      }
      function checkUpdate() {
        if (document.hidden || !navigator.onLine || Date.now() - lastCheck < 60_000) return;
        lastCheck = Date.now();
        void registration.update().catch(() => undefined);
      }

      showUpdate();
      observeInstall();
      registration.addEventListener('updatefound', observeInstall);
      window.addEventListener('focus', checkUpdate);
      window.addEventListener('pageshow', checkUpdate);
      window.addEventListener('online', checkUpdate);
      document.addEventListener('visibilitychange', checkUpdate);
      setInterval(checkUpdate, 30 * 60_000);
      updateButton.addEventListener('click', () => {
        if (!registration.waiting) return;
        reloadRequested = true;
        updateButton.disabled = true;
        registration.waiting.postMessage({ type: 'ACTIVATE_UPDATE' });
      });

      void workers.ready.then(() => { ready.hidden = false; });
    }).catch(() => {
      // The normal site still works if storage or service workers are blocked.
    });
  }
}
