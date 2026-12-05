import { coreApi } from './links';

export type SubmitStatus = 'success' | 'offline' | 'limited' | 'failed';

export async function submitToCore(endpoint: '/public-feedback' | '/telemetry/ingest', payload: object): Promise<SubmitStatus> {
  if (!navigator.onLine) return 'offline';

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12_000);
  try {
    const native = import.meta.env.PUBLIC_NATIVE_APP === '1';
    const request = native
      ? (await import('@tauri-apps/plugin-http')).fetch
      : fetch;
    const response = await request(coreApi + endpoint, {
      method: 'POST',
      credentials: 'omit',
      redirect: 'error',
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
      ...(native ? { maxRedirections: 0, connectTimeout: 12_000 } : {}),
    });
    if (response.status === 429) return 'limited';
    if (!response.ok) return 'failed';
    const data = await response.json();
    return data.success === true && data.status === 'success' ? 'success' : 'failed';
  } catch {
    return navigator.onLine ? 'failed' : 'offline';
  } finally {
    clearTimeout(timeout);
  }
}
