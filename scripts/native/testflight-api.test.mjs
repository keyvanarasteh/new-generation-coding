import assert from 'node:assert/strict';
import { generateKeyPairSync, verify } from 'node:crypto';
import test from 'node:test';
import {
  courseApp, createAppStoreClient, distributeBuild, platforms, selectBuild, selectGroups, versionBuilds, waitForBuild,
} from './testflight-api.mjs';
import { checkMacMetadata } from './macos-package.mjs';

const app = { id: 'app', attributes: { bundleId: 'com.qrofessor.coding' } };
const build = (processingState = 'VALID', extra = {}) => ({
  id: 'build', attributes: { version: '31', processingState, ...extra },
});
const group = (id, internal, automatic = false) => ({
  id, attributes: { name: id, isInternalGroup: internal, hasAccessToAllBuilds: automatic },
});

test('App Store requests use Apple ES256 tokens and exact iOS build filters', async () => {
  const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const seen = [];
  const issuer = 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';
  const client = createAppStoreClient({
    keyId: 'ABCDEF0123', issuerId: issuer, privateKey: privateKey.export({ type: 'pkcs8', format: 'pem' }),
  }, {
    pause: async () => {},
    fetchImpl: async (url, { headers }) => {
      const [header, payload, signature] = headers.Authorization.slice('Bearer '.length).split('.');
      assert.deepEqual(JSON.parse(Buffer.from(header, 'base64url')), { alg: 'ES256', kid: 'ABCDEF0123', typ: 'JWT' });
      const { aud, iss, exp, iat } = JSON.parse(Buffer.from(payload, 'base64url'));
      assert.equal(aud, 'appstoreconnect-v1');
      assert.equal(iss, issuer);
      assert.equal(exp - iat, 900);
      assert.ok(verify('sha256', Buffer.from(`${header}.${payload}`),
        { key: publicKey, dsaEncoding: 'ieee-p1363' }, Buffer.from(signature, 'base64url')));
      seen.push(url);
      if (seen.length === 1) return new Response('{}', { status: 429, headers: { 'Retry-After': '0' } });
      return Response.json({ data: url.pathname === '/v1/apps' ? [app] : [build()] });
    },
  });
  assert.deepEqual(await courseApp(client, app.attributes.bundleId, app.id), app);
  assert.deepEqual(await versionBuilds(client, app, '0.1.2', '31'), [build()]);
  const request = seen.at(-1);
  assert.equal(request.searchParams.get('filter[app]'), app.id);
  assert.equal(request.searchParams.get('filter[preReleaseVersion.platform]'), 'IOS');
  assert.equal(request.searchParams.get('filter[preReleaseVersion.version]'), '0.1.2');
  assert.equal(request.searchParams.get('filter[version]'), '31');
  await assert.rejects(client.request('https://other.example/v1/apps'), /Unexpected App Store Connect URL/);
});

test('processing wait accepts valid builds and refuses ambiguous, expired, and failed results', async () => {
  const states = [[], [build('PROCESSING')], [build()]];
  let now = 0;
  const waitOptions = { now: () => now, pause: async (ms) => { now += ms; }, log: () => {} };
  assert.deepEqual(await waitForBuild({ list: async () => states.shift() }, app, '0.1.2', '31', waitOptions), build());
  await assert.rejects(waitForBuild({ list: async () => [build('INVALID')] }, app, '0.1.2', '31', waitOptions), /INVALID/);
  await assert.rejects(waitForBuild({ list: async () => [build('VALID', { expired: true })] }, app, '0.1.2', '31', waitOptions), /expired/);
  assert.throws(() => selectBuild([build(), build('PROCESSING', { version: '32' })]), /multiple builds/);
});

test('external groups require an explicit selection and review opt-in', () => {
  const internal = group('Internal', true);
  const external = group('External', false);
  assert.deepEqual(selectGroups([external, internal], [], true), [internal]);
  assert.throws(() => selectGroups([external], [], true), /No internal TestFlight groups/);
  assert.throws(() => selectGroups([external, internal], ['External'], false), /require TESTFLIGHT_SUBMIT_EXTERNAL_REVIEW/);
  assert.throws(() => selectGroups([external, internal], ['typo'], true), /Expected one/);
  assert.deepEqual(selectGroups([external, internal], ['external'], true), [external]);
});

test('handoff preserves notes, skips assigned groups, and can be retried without duplicate writes', async () => {
  const writes = [];
  const notes = [{ id: 'note', attributes: { locale: 'en-US', whatsNew: 'Existing notes' } }];
  const assignments = new Map([['Manual', new Set(['build'])], ['External', new Set(['other-build'])]]);
  let review;
  const client = {
    list: async (route, query) => {
      if (route.endsWith('/betaBuildLocalizations')) return notes;
      if (route === '/v1/builds') {
        assert.equal(query['filter[id]'], build().id);
        return assignments.get(query['filter[betaGroups]'])?.has(query['filter[id]']) ? [build()] : [];
      }
      throw new Error(`Unexpected list ${route}`);
    },
    request: async (route, options) => {
      if (route.endsWith('/buildBetaDetail')) return { data: { attributes: {} } };
      if (route.endsWith('/betaAppReviewSubmission')) return { data: review ?? null };
      if (options.method !== 'POST') throw new Error(`Unexpected request ${route}`);
      writes.push(route);
      if (route === '/v1/betaBuildLocalizations') {
        notes.push({ id: 'tr-note', attributes: options.data.attributes });
      } else if (route.endsWith('/relationships/builds')) {
        assert.deepEqual(options.data, [{ type: 'builds', id: build().id }]);
        const groupId = route.split('/')[3];
        assignments.get(groupId).add(options.data[0].id);
      } else if (route === '/v1/betaAppReviewSubmissions') {
        review = { attributes: { betaReviewState: 'WAITING_FOR_REVIEW' } };
        return { data: review };
      } else {
        throw new Error(`Unexpected mutation ${route}`);
      }
    },
  };
  const groups = [group('Auto', true, true), group('Manual', true), group('External', false)];
  const translations = { 'en-US': 'Replacement', tr: 'Dersi aç ve incele.' };
  const first = await distributeBuild(client, build(), groups, translations);
  assert.deepEqual(first, {
    added: ['External'], alreadyAssigned: ['Manual'], automatic: ['Auto'], review: 'WAITING_FOR_REVIEW',
  });
  assert.equal(notes[0].attributes.whatsNew, 'Existing notes');
  assert.deepEqual(writes, [
    '/v1/betaBuildLocalizations', '/v1/betaGroups/External/relationships/builds', '/v1/betaAppReviewSubmissions',
  ]);
  const second = await distributeBuild(client, build(), groups, translations);
  assert.deepEqual(second.alreadyAssigned, ['Manual', 'External']);
  assert.equal(writes.length, 3);
});

test('an existing rejected or expired external review stops the handoff before any write', async () => {
  for (const betaReviewState of ['REJECTED', 'EXPIRED']) {
    const client = {
      request: async (route, options) => {
        assert.equal(route, '/v1/builds/build/betaAppReviewSubmission');
        assert.equal(options, undefined);
        return { data: { attributes: { betaReviewState } } };
      },
    };
    await assert.rejects(distributeBuild(client, build(), [group('External', false)], {}), new RegExp(betaReviewState));
  }
});

test('export-compliance problems stop the handoff before a mutation', async () => {
  const client = {
    request: async (route) => {
      assert.ok(route.endsWith('/buildBetaDetail'));
      return { data: { attributes: { internalBuildState: 'MISSING_EXPORT_COMPLIANCE' } } };
    },
  };
  await assert.rejects(distributeBuild(client, build(), [group('Internal', true)], {}), /export-compliance/);
});

test('macOS lookups and waits filter by platform so an iOS build cannot be selected', async () => {
  const queries = [];
  const client = { list: async (route, query) => { queries.push(query); return [build()]; } };
  await versionBuilds(client, app, '0.1.4', '31', platforms.macos);
  await waitForBuild(client, app, '0.1.4', '31', { platform: platforms.macos, log: () => {} });
  assert.deepEqual(queries.map((query) => query['filter[preReleaseVersion.platform]']), ['MAC_OS', 'MAC_OS']);
});

test('macOS package metadata must be universal, sandboxed, and match the release', () => {
  const expected = { bundleId: 'com.qrofessor.coding', version: '0.1.4', buildNumber: '31', teamId: 'TEAM' };
  const valid = {
    info: { CFBundleIdentifier: expected.bundleId, CFBundleShortVersionString: '0.1.4', CFBundleVersion: '31', ITSAppUsesNonExemptEncryption: false },
    entitlements: {
      'com.apple.security.app-sandbox': true,
      'com.apple.application-identifier': 'TEAM.com.qrofessor.coding',
      'com.apple.developer.team-identifier': 'TEAM',
    },
    architectures: ['x86_64', 'arm64'],
  };
  assert.equal(checkMacMetadata(valid, expected), '31');
  assert.throws(() => checkMacMetadata(valid, { ...expected, buildNumber: '32' }), /build number/);
  const undeclared = { ...valid.info, ITSAppUsesNonExemptEncryption: undefined };
  assert.throws(() => checkMacMetadata({ ...valid, info: undeclared }, expected), /ITSAppUsesNonExemptEncryption/);
  assert.throws(() => checkMacMetadata({ ...valid, architectures: ['arm64'] }, expected), /both arm64 and x86_64/);
  assert.throws(() => checkMacMetadata({ ...valid, entitlements: {} }, expected), /App Sandbox/);
  assert.throws(() => checkMacMetadata(valid, { ...expected, teamId: 'OTHER' }), /Apple team/);
});
