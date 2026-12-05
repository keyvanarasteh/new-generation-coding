const maxAge = 48 * 60 * 60 * 1000;
const validId = /^[0-9a-f]{32}$/;
const validPath = /^\/(?:(?:tr|fa)\/)?(?:learn\/[a-z0-9-]{1,140}\/)?$/;

export function validBatch(batch, now) {
  return typeof batch?.clientId === 'string' && validId.test(batch.clientId)
    && Array.isArray(batch.views) && batch.views.length > 0 && batch.views.length <= 10
    && new Set(batch.views.map((view) => view?.id)).size === batch.views.length
    && batch.views.every((view) => typeof view?.id === 'string' && validId.test(view.id)
      && typeof view.path === 'string' && validPath.test(view.path)
      && Number.isSafeInteger(view.time) && view.time <= now && now - view.time <= maxAge);
}

async function jsonBody(request) {
  if (!request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let body = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > 8192) {
      await reader.cancel();
      return null;
    }
    body += decoder.decode(value, { stream: true });
  }
  try { return JSON.parse(body + decoder.decode()); } catch { return null; }
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/page-views' || request.method !== 'POST') {
      return new Response(null, { status: 404 });
    }
    const ip = request.headers.get('CF-Connecting-IP');
    if (!ip || !(await env.VIEW_RATE_LIMIT.limit({ key: ip })).success) {
      return new Response(null, { status: 429 });
    }
    const batch = await jsonBody(request);
    if (!validBatch(batch, Date.now())) return new Response(null, { status: 400 });
    const instance = env.VIEW_DELIVERY.get(env.VIEW_DELIVERY.idFromName(batch.clientId));
    return instance.fetch('https://native-course.internal/deliver', {
      method: 'POST',
      body: JSON.stringify(batch),
    });
  },
};

export class ViewDelivery {
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }

  async fetch(request) {
    const { clientId, views } = await request.json();
    return this.state.blockConcurrencyWhile(async () => {
      const keys = views.map((view) => `view:${view.id}`);
      const known = await this.state.storage.get(keys);
      const pending = views.filter((view) => !known.has(`view:${view.id}`));
      if (!pending.length) return new Response(null, { status: 204 });

      const now = Date.now();
      const claims = Object.fromEntries(pending.map((view) => [`view:${view.id}`, now]));
      await this.state.storage.put(claims);
      if (await this.state.storage.getAlarm() === null) {
        await this.state.storage.setAlarm(now + maxAge);
      }

      const query = new URLSearchParams({
        measurement_id: this.env.GA4_MEASUREMENT_ID,
        api_secret: this.env.GA4_API_SECRET,
      });
      // Reserve IDs before sending so ambiguous network failures cannot replay an event.
      try {
        const result = await fetch(`https://www.google-analytics.com/mp/collect?${query}`, {
          method: 'POST',
          signal: AbortSignal.timeout(8000),
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            client_id: clientId,
            consent: { ad_user_data: 'DENIED', ad_personalization: 'DENIED' },
            events: pending.map(({ id, path, time }) => ({
              name: 'page_view',
              timestamp_micros: time * 1000,
              params: {
                event_id: id,
                page_location: `https://keyvanarasteh.github.io/new-generation-coding${path}`,
                page_title: 'New Generation Coding',
                source_platform: 'native_course',
              },
            })),
          }),
        });
        if (!result.ok) {
          // Explicit rate limiting can be retried. Other outcomes may have reached Google.
          if (result.status === 429) await this.state.storage.delete(Object.keys(claims));
          return new Response(null, { status: 503 });
        }
        return new Response(null, { status: 204 });
      } catch {
        return new Response(null, { status: 503 });
      }
    });
  }

  async alarm() {
    const records = await this.state.storage.list({ prefix: 'view:' });
    const cutoff = Date.now() - maxAge;
    const expired = [...records].filter(([, received]) => received <= cutoff).map(([key]) => key);
    for (let index = 0; index < expired.length; index += 100) {
      await this.state.storage.delete(expired.slice(index, index + 100));
    }
    if (records.size > expired.length) {
      await this.state.storage.setAlarm(Date.now() + 60 * 60 * 1000);
    }
  }
}
