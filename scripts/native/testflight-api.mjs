import { createPrivateKey, sign } from 'node:crypto';
import { setTimeout as sleep } from 'node:timers/promises';

const origin = 'https://api.appstoreconnect.apple.com';
const json64 = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
const identifier = (value) => encodeURIComponent(value);
const buildFields = 'version,processingState,uploadedDate,expirationDate,expired,usesNonExemptEncryption,buildAudienceType';

export class AppStoreError extends Error {
  constructor(status, problem) {
    super(`App Store Connect HTTP ${status}: ${[problem?.code, problem?.title, problem?.detail].filter(Boolean).join(' — ').slice(0, 500) || 'request failed'}`);
    this.status = status;
  }
}

export function createAppStoreClient({ keyId, issuerId, privateKey }, { fetchImpl = fetch, pause = sleep } = {}) {
  if (!/^[A-Z0-9]{10}$/.test(keyId ?? '') || !/^[0-9a-f-]{36}$/i.test(issuerId ?? '')) {
    throw new Error('Configure APPLE_API_KEY and APPLE_API_ISSUER in the native-release environment.');
  }
  if (!privateKey?.trim()) throw new Error('Configure APPLE_API_KEY_P8 in the native-release environment.');
  const key = createPrivateKey(privateKey);
  if (key.asymmetricKeyType !== 'ec' || key.asymmetricKeyDetails?.namedCurve !== 'prime256v1') {
    throw new Error('The App Store Connect private key must be a P-256 key.');
  }

  function token() {
    const now = Math.floor(Date.now() / 1000);
    const text = `${json64({ alg: 'ES256', kid: keyId, typ: 'JWT' })}.${json64({
      iss: issuerId, iat: now, exp: now + 900, aud: 'appstoreconnect-v1',
    })}`;
    return `${text}.${sign('sha256', Buffer.from(text), { key, dsaEncoding: 'ieee-p1363' }).toString('base64url')}`;
  }

  async function request(route, { method = 'GET', data, query } = {}) {
    const url = new URL(route, origin);
    if (url.origin !== origin || !url.pathname.startsWith('/v1/') || url.username || url.password) {
      throw new Error('Unexpected App Store Connect URL.');
    }
    for (const [name, value] of Object.entries(query ?? {})) url.searchParams.set(name, value);
    for (let attempt = 0; ; attempt++) {
      const headers = { Authorization: `Bearer ${token()}`, Accept: 'application/json' };
      if (data !== undefined) headers['Content-Type'] = 'application/json';
      let response;
      try {
        response = await fetchImpl(url, {
          headers, method, body: data === undefined ? undefined : JSON.stringify({ data }),
          redirect: 'error', signal: AbortSignal.timeout(20_000),
        });
      } catch (error) {
        if (method !== 'GET' || attempt >= 2) throw error;
        await pause(1000 * 2 ** attempt);
        continue;
      }
      const payload = response.status === 204 ? null : await response.json().catch(() => null);
      if (response.ok) {
        if (response.status !== 204 && payload === null) throw new Error('App Store Connect returned an invalid response.');
        return payload;
      }
      if (method !== 'GET' || attempt >= 2 || (response.status !== 429 && response.status < 500)) {
        throw new AppStoreError(response.status, payload?.errors?.[0]);
      }
      const delay = Number(response.headers.get('retry-after')) * 1000 || 1000 * 2 ** attempt;
      await pause(Math.max(0, Math.min(delay, 30_000)));
    }
  }

  async function list(route, query) {
    const rows = [];
    for (let page = 0; page < 25; page++) {
      const result = await request(route, { query });
      if (!Array.isArray(result?.data)) throw new Error('App Store Connect returned an invalid collection.');
      rows.push(...result.data);
      if (!result.links?.next) return rows;
      route = result.links.next;
      query = undefined;
    }
    throw new Error('App Store Connect exceeded the collection page limit.');
  }

  return { request, list };
}

export async function courseApp(client, bundleId, expectedAppId) {
  const apps = await client.list('/v1/apps', {
    'filter[bundleId]': bundleId, 'fields[apps]': 'bundleId,name', limit: 2,
  });
  if (apps.length !== 1 || apps[0].attributes.bundleId !== bundleId ||
      (expectedAppId && apps[0].id !== expectedAppId)) {
    throw new Error(`Expected one App Store Connect app for ${bundleId}. Check app access and TESTFLIGHT_APP_ID.`);
  }
  return apps[0];
}

export const platforms = { ios: 'IOS', macos: 'MAC_OS' };

export function versionBuilds(client, app, version, buildNumber, platform = platforms.ios) {
  return client.list('/v1/builds', {
    'filter[app]': app.id,
    'filter[preReleaseVersion.platform]': platform,
    'filter[preReleaseVersion.version]': version,
    ...(buildNumber ? { 'filter[version]': buildNumber } : {}),
    'fields[builds]': buildFields, sort: '-uploadedDate', limit: 200,
  });
}

export function betaGroups(client, app) {
  return client.list(`/v1/apps/${identifier(app.id)}/betaGroups`, {
    'fields[betaGroups]': 'name,isInternalGroup,hasAccessToAllBuilds', limit: 200,
  });
}

export function selectGroups(groups, names, externalReview) {
  const wanted = new Set(names.map((name) => name.trim().toLowerCase()).filter(Boolean));
  const selected = groups.filter((group) => wanted.size ?
    wanted.has(group.attributes.name.toLowerCase()) : group.attributes.isInternalGroup);
  for (const name of wanted) {
    if (selected.filter((group) => group.attributes.name.toLowerCase() === name).length !== 1) {
      throw new Error(`Expected one TestFlight group matching "${name}".`);
    }
  }
  if (!selected.length) throw new Error('No internal TestFlight groups exist. Create one or select a named group.');
  if (!externalReview && selected.some((group) => !group.attributes.isInternalGroup)) {
    throw new Error('External groups require TESTFLIGHT_SUBMIT_EXTERNAL_REVIEW=true.');
  }
  return selected;
}

export function selectBuild(rows, buildNumber) {
  const matches = rows.filter((build) => buildNumber ?
    build.attributes.version === buildNumber : !build.attributes.expired);
  if (matches.length > 1) throw new Error('This version has multiple builds. Specify the exact build number.');
  return matches[0];
}

export async function waitForBuild(client, app, version, buildNumber, {
  maxWait = 30 * 60_000, interval = 30_000, now = Date.now, pause = sleep, log = console.log, platform = platforms.ios,
} = {}) {
  const deadline = now() + maxWait;
  for (;;) {
    const rows = await versionBuilds(client, app, version, buildNumber, platform);
    const build = selectBuild(rows, buildNumber);
    if (!build && rows.length && rows.every((item) => item.attributes.expired)) {
      throw new Error('The TestFlight builds for this version have expired.');
    }
    const state = build?.attributes.processingState ?? 'awaiting App Store Connect';
    if (build?.attributes.expired) throw new Error('This TestFlight build has expired.');
    if (state === 'VALID') return build;
    if (state === 'FAILED' || state === 'INVALID') throw new Error(`Apple processing ended with ${state}.`);
    if (now() >= deadline) throw new Error(`Build ${version} is still ${state}. Retry the distribute operation.`);
    log(`TestFlight ${version}: ${state}`);
    await pause(Math.min(interval, deadline - now()));
  }
}

export async function betaDetails(client, build) {
  const route = `/v1/builds/${identifier(build.id)}/buildBetaDetail`;
  return (await client.request(route).catch((error) => {
    if (error.status !== 404) throw error;
    return null;
  }))?.data?.attributes ?? null;
}

async function setNotes(client, build, notes) {
  if (!Object.keys(notes).length) return;
  const route = `/v1/builds/${identifier(build.id)}/betaBuildLocalizations`;
  const localizations = await client.list(route, { 'fields[betaBuildLocalizations]': 'locale,whatsNew', limit: 200 });
  for (const [locale, whatsNew] of Object.entries(notes)) {
    const record = localizations.find((item) => item.attributes.locale === locale);
    if (record?.attributes.whatsNew?.trim()) continue;
    const type = 'betaBuildLocalizations';
    if (record) {
      await client.request(`/v1/betaBuildLocalizations/${identifier(record.id)}`, {
        method: 'PATCH', data: { type, id: record.id, attributes: { whatsNew } },
      });
    } else {
      await client.request('/v1/betaBuildLocalizations', {
        method: 'POST', data: { type, attributes: { locale, whatsNew },
          relationships: { build: { data: { type: 'builds', id: build.id } } } },
      });
    }
  }
}

export async function distributeBuild(client, build, groups, notes) {
  if (build.attributes.expired || build.attributes.processingState !== 'VALID') {
    throw new Error('A valid and unexpired TestFlight build is required.');
  }
  const external = groups.some((group) => !group.attributes.isInternalGroup);
  if (external && build.attributes.buildAudienceType === 'INTERNAL_ONLY') {
    throw new Error('Apple marked this build as internal-only.');
  }
  const submissionRoute = `/v1/builds/${identifier(build.id)}/betaAppReviewSubmission`;
  const submission = async () => (await client.request(submissionRoute).catch((error) => {
    if (error.status !== 404) throw error;
    return null;
  }))?.data;
  const reviewState = (review, fallback) => {
    const state = review.attributes?.betaReviewState ?? fallback;
    if (['REJECTED', 'EXPIRED'].includes(state)) {
      throw new Error(`Beta App Review is ${state}. Check the build in App Store Connect.`);
    }
    return state;
  };
  const existingReview = external ? await submission() : null;
  const result = { added: [], automatic: [], alreadyAssigned: [], review: existingReview ? reviewState(existingReview, 'already submitted') : null };
  if (groups.length || Object.keys(notes).length) {
    const details = await betaDetails(client, build);
    if (Object.values(details ?? {}).includes('MISSING_EXPORT_COMPLIANCE')) {
      throw new Error('App Store Connect requires an export-compliance declaration for this build.');
    }
    await setNotes(client, build, notes);
  }
  for (const group of groups) {
    const { name, isInternalGroup, hasAccessToAllBuilds } = group.attributes;
    if (isInternalGroup && hasAccessToAllBuilds) {
      result.automatic.push(name);
      continue;
    }
    const route = `/v1/betaGroups/${identifier(group.id)}/relationships/builds`;
    const already = async () => (await client.list('/v1/builds', {
      'filter[betaGroups]': group.id, 'filter[id]': build.id, limit: 1,
    })).some((item) => item.id === build.id);
    if (await already()) {
      result.alreadyAssigned.push(name);
      continue;
    }
    try {
      await client.request(route, { method: 'POST', data: [{ type: 'builds', id: build.id }] });
      result.added.push(name);
    } catch (error) {
      if (error.status !== 409 || !(await already())) throw error;
      result.alreadyAssigned.push(name);
    }
  }

  if (external && !existingReview) {
    let review;
    try {
      const created = await client.request('/v1/betaAppReviewSubmissions', {
        method: 'POST', data: { type: 'betaAppReviewSubmissions',
          relationships: { build: { data: { type: 'builds', id: build.id } } } },
      });
      result.review = reviewState(created?.data ?? {}, 'submitted');
    } catch (error) {
      if (error.status !== 409) throw error;
      review = await submission();
      if (!review) throw error;
      result.review = reviewState(review, 'already submitted');
    }
  }
  return result;
}
