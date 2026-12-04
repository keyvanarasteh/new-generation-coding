// REVISION and RELEASE are supplied from the completed static build.
const scope = new URL(self.registration.scope);
const prefix = `ngc-pwa:${scope.pathname}:`;
const current = prefix + REVISION;
const published = new Set(RELEASE.map((path) => new URL(path, scope).href));

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(current);
    try {
      await cache.addAll([...published].map((url) => new Request(url, { cache: 'reload' })));
    } catch (error) {
      await caches.delete(current);
      throw error;
    }
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const previous = (await caches.keys()).filter((key) => key.startsWith(prefix) && key !== current);
    // Retain the previous release for fingerprinted assets still in use by other tabs.
    await Promise.all(previous.slice(0, -1).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'ACTIVATE_UPDATE') event.waitUntil(self.skipWaiting());
});

function releaseUrl(url) {
  const key = new URL(url.pathname, scope.origin);
  if (published.has(key.href)) return key.href;
  if (key.pathname.endsWith('/index.html')) key.pathname = key.pathname.slice(0, -'index.html'.length);
  else if (!key.pathname.endsWith('/')) key.pathname += '/';
  return published.has(key.href) ? key.href : undefined;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;

  const key = releaseUrl(url);
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(current);
      const match = key && await cache.match(key);
      if (match) return match;
      try {
        return await fetch(request);
      } catch {
        const locale = url.pathname.slice(scope.pathname.length).split('/')[0];
        const fallback = locale === 'tr' || locale === 'fa' ? `${locale}/offline/` : 'offline/';
        const page = await cache.match(new URL(fallback, scope).href);
        return new Response(page?.body ?? 'Offline', {
          status: 503,
          headers: { 'Content-Type': page?.headers.get('Content-Type') ?? 'text/plain; charset=utf-8' },
        });
      }
    })());
    return;
  }

  const isVersionedAsset = url.pathname.startsWith(new URL('_astro/', scope).pathname);
  if (key || isVersionedAsset) {
    event.respondWith((async () => {
      const cache = await caches.open(current);
      const match = await cache.match(key ?? url.href);
      if (match) return match;
      if (isVersionedAsset) {
        const older = (await caches.keys()).filter((name) => name.startsWith(prefix) && name !== current);
        for (const name of older.reverse()) {
          const cached = await caches.match(url.href, { cacheName: name });
          if (cached) return cached;
        }
      }
      return fetch(request);
    })());
  }
});
