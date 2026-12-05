import assert from 'node:assert/strict';
import { after, mock, test } from 'node:test';
import { validBatch, ViewDelivery } from './index.mjs';

after(() => mock.restoreAll());

test('accepts only bounded, recent course page views', () => {
  const id = '0'.repeat(32);
  const now = Date.now();
  const view = { id, path: '/tr/learn/first-decision/', time: now };
  const batch = { clientId: '1'.repeat(32), views: [view] };
  assert.equal(validBatch(batch, now), true);
  assert.equal(validBatch({ ...batch, views: [view, view] }, now), false);
  for (const invalid of [
    { path: '/settings/' },
    { path: '/learn/x/?source=private' },
    { path: '/../../learn/first-decision/' },
    { time: now - 49 * 60 * 60 * 1000 },
    { time: now + 100 },
  ]) {
    assert.equal(validBatch({ ...batch, views: [{ ...view, ...invalid }] }, now), false);
  }
});

test('a replayed batch is forwarded to Google once', async () => {
  const requests = mock.method(globalThis, 'fetch', async () => new Response(null, { status: 204 }));
  const entries = new Map();
  const context = {
    blockConcurrencyWhile: (callback) => callback(),
    storage: {
      get: async (keys) => new Map(keys.filter((key) => entries.has(key)).map((key) => [key, entries.get(key)])),
      put: async (object) => { for (const [key, value] of Object.entries(object)) entries.set(key, value); },
      getAlarm: async () => null,
      setAlarm: async () => {},
    },
  };
  const relay = new ViewDelivery(context, { GA4_MEASUREMENT_ID: 'G-TEST', GA4_API_SECRET: 'test' });
  const execute = () => relay.fetch(new Request('https://relay.example/deliver', {
    method: 'POST',
    body: JSON.stringify({ clientId: '1'.repeat(32), views: [{ id: '2'.repeat(32), path: '/', time: Date.now() }] }),
  }));
  assert.equal((await execute()).status, 204);
  assert.equal((await execute()).status, 204);
  assert.equal(requests.mock.callCount(), 1);
  const payload = JSON.parse(requests.mock.calls[0].arguments[1].body);
  assert.deepEqual(payload.consent, { ad_user_data: 'DENIED', ad_personalization: 'DENIED' });
  assert.equal(payload.events[0].name, 'page_view');
});
