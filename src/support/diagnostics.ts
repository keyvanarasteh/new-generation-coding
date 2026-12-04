import { submitToCore } from './api';

type Kind = 'script-error' | 'unhandled-rejection';
type Draft = {
  id: string;
  kind: Kind;
  route: string;
  locale: string;
  script?: string;
  line?: number;
};

const { supportScope, supportRoute } = document.body.dataset;
const captureKey = `ngc-support:${supportScope}:enabled`;
const draftKey = `ngc-support:${supportScope}:draft`;
const categories = new Set<Kind>(['script-error', 'unhandled-rejection']);
const safeRoute = /^\/[a-z0-9/-]{0,240}$/;
const safeScript = /^[a-zA-Z0-9._-]{1,96}\.js$/;
const safeId = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
let renderSettings = () => {};

function get(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function readDraft(): Draft | undefined {
  const value = get(draftKey);
  if (!value) return;
  try {
    const { id, kind, route, locale, script, line } = JSON.parse(value);
    if (typeof id !== 'string' || !safeId.test(id) || !categories.has(kind) ||
        typeof route !== 'string' || !safeRoute.test(route) ||
        !['en', 'tr', 'fa'].includes(locale)) return;
    const file = typeof script === 'string' && (script === 'inline' || safeScript.test(script)) ? script : undefined;
    const fileLine = file && Number.isInteger(line) && line > 0 && line <= 1000000 ? line : undefined;
    return { id, kind, route, locale, script: file, line: fileLine };
  } catch {
    return;
  }
}

function detail(event: ErrorEvent) {
  if (!event.filename || !Number.isInteger(event.lineno) || event.lineno <= 0 || event.lineno > 1000000) return {};
  try {
    const url = new URL(event.filename, location.origin);
    if (url.origin !== location.origin) return {};
    const assets = `${supportScope}_astro/`;
    const name = url.pathname.slice(assets.length);
    if (url.pathname.startsWith(assets) && safeScript.test(name)) return { script: name, line: event.lineno };
    if (url.pathname === supportRoute) return { script: 'inline', line: event.lineno };
  } catch {
    return {};
  }
  return {};
}

function capture(kind: Kind, extra: Pick<Draft, 'script' | 'line'> = {}) {
  if (get(captureKey) !== 'yes' || !supportRoute || !safeRoute.test(supportRoute)) return;
  try {
    const draft: Draft = {
      id: crypto.randomUUID(),
      kind,
      route: supportRoute,
      locale: document.documentElement.lang,
      ...extra,
    };
    localStorage.setItem(draftKey, JSON.stringify(draft));
    renderSettings();
  } catch {
    // A failed diagnostic capture must never obscure the course error.
  }
}

window.addEventListener('error', (event) => {
  if (event instanceof ErrorEvent) capture('script-error', detail(event));
});
window.addEventListener('unhandledrejection', () => capture('unhandled-rejection'));

const settings = document.querySelector<HTMLElement>('[data-diagnostic-settings]');
if (settings) {
  const choice = settings.querySelector<HTMLInputElement>('[data-diagnostic-choice]')!;
  const panel = settings.querySelector<HTMLElement>('[data-diagnostic-report]')!;
  const preview = panel.querySelector<HTMLElement>('pre')!;
  const empty = settings.querySelector<HTMLElement>('[data-diagnostic-empty]')!;
  const blocked = settings.querySelector<HTMLElement>('[data-storage-blocked]')!;
  const send = panel.querySelector<HTMLButtonElement>('[data-send-report]')!;
  const clear = panel.querySelector<HTMLButtonElement>('[data-clear-report]')!;
  const status = settings.querySelector<HTMLElement>('[data-support-status]')!;
  let sending = false;

  renderSettings = () => {
    choice.checked = get(captureKey) === 'yes';
    const draft = choice.checked ? readDraft() : undefined;
    panel.hidden = !draft;
    empty.hidden = Boolean(draft);
    choice.disabled = sending;
    send.disabled = sending;
    clear.disabled = sending;
    if (draft) {
      const { id, kind, route, locale, script, line } = draft;
      preview.textContent = JSON.stringify({ id, kind, route, locale, script, line }, null, 2);
    } else {
      preview.textContent = '';
    }
  };

  function changeStorage(change: () => void) {
    try {
      change();
      blocked.hidden = true;
    } catch {
      blocked.hidden = false;
    }
    renderSettings();
  }

  choice.addEventListener('change', () => {
    const enabled = choice.checked;
    status.textContent = '';
    changeStorage(() => {
      if (enabled) localStorage.setItem(captureKey, 'yes');
      else {
        localStorage.removeItem(captureKey);
        localStorage.removeItem(draftKey);
      }
    });
  });
  clear.addEventListener('click', () => {
    status.textContent = '';
    changeStorage(() => localStorage.removeItem(draftKey));
    choice.focus();
  });
  send.addEventListener('click', async () => {
    const draft = readDraft();
    if (sending || !draft || get(captureKey) !== 'yes') return;
    sending = true;
    status.textContent = '';
    renderSettings();
    const result = await submitToCore('/telemetry/ingest', {
      request_id: draft.id,
      method: 'CLIENT',
      path: draft.route,
      resolver: 'browser-runtime',
      status_code: 500,
      duration_ms: 0,
      source: 'new-generation-coding',
      error_message: draft.kind,
      metadata: { locale: draft.locale, script: draft.script, line: draft.line },
    });
    sending = false;
    if (result === 'success' && readDraft()?.id === draft.id) {
      changeStorage(() => localStorage.removeItem(draftKey));
      choice.focus();
    }
    status.textContent = status.dataset[result]!;
    renderSettings();
  });

  window.addEventListener('storage', (event) => {
    if (event.key === null || event.key === captureKey || event.key === draftKey) renderSettings();
  });
  window.addEventListener('pageshow', renderSettings);
  renderSettings();
  settings.hidden = false;
}
