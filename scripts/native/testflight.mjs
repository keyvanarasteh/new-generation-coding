import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { buildNumberPattern, verifyIosPackage } from './ios-package.mjs';
import { verifyMacPackage } from './macos-package.mjs';
import {
  betaDetails, betaGroups, courseApp, createAppStoreClient, distributeBuild, platforms, selectBuild,
  selectGroups, versionBuilds, waitForBuild,
} from './testflight-api.mjs';

const actions = new Set(['status', 'validate', 'upload', 'distribute', 'publish']);
const versionPattern = /^\d+\.\d+\.\d+$/;
const duplicate = /DUPLICATE_BINARY_UPLOAD|redundant binary upload|(?:build number|bundle version).*already (?:exists|been uploaded)|(?:already uploaded).*build number/i;

function execute(command, args, options = {}) {
  const result = spawnSync(command, args, { maxBuffer: 4 * 1024 * 1024, ...options });
  if (result.error) throw result.error;
  return result;
}

async function checkChecksum(path, checksums) {
  const checksumFile = await readFile(checksums, 'utf8');
  const matching = checksumFile.split(/\r?\n/).map((line) => /^([a-f0-9]{64}) [ *](.+)$/.exec(line))
    .filter((line) => line?.[2] === basename(path));
  if (matching.length !== 1) throw new Error('The release checksum file must contain exactly one entry for the package.');
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(path)) hash.update(chunk);
  if (hash.digest('hex') !== matching[0][1]) throw new Error('The package does not match the release checksum.');
}

async function delivery(operation, path, credentials, platform) {
  if (!process.env.RUNNER_TEMP) throw new Error('Use the hosted TestFlight workflow for binary delivery.');
  const directory = await mkdtemp(join(process.env.RUNNER_TEMP, 'ngc-testflight-'));
  try {
    const keyDir = join(directory, 'private_keys');
    await mkdir(keyDir, { mode: 0o700 });
    await writeFile(join(keyDir, `AuthKey_${credentials.keyId}.p8`), credentials.privateKey.trimEnd() + '\n', { mode: 0o600 });
    const env = { ...process.env, API_PRIVATE_KEYS_DIR: keyDir };
    delete env.APPLE_API_KEY_P8;
    const result = execute('xcrun', [
      'altool', operation === 'validate' ? '--validate-app' : '--upload-app', '--type', platform,
      '--file', path, '--apiKey', credentials.keyId, '--apiIssuer', credentials.issuerId,
      '--output-format', 'json',
    ], { cwd: directory, env, encoding: 'utf8', timeout: 15 * 60_000 });
    if (result.status === 0) return 'accepted';
    const message = [result.stdout, result.stderr].filter(Boolean).join('\n');
    if (operation === 'upload' && duplicate.test(message)) return 'already uploaded';
    throw new Error(`Apple ${operation} failed: ${message.trim().slice(-2500) || result.signal || result.status}`);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

function notesFor(version) {
  const json = process.env.TESTFLIGHT_NOTES_JSON?.trim();
  const defaults = {
    'en-US': `New Generation Coding ${version}. Try opening a lesson offline, tracing its flowchart, and saving your progress. Release notes: https://github.com/keyvanarasteh/new-generation-coding/releases/tag/native-v${version}`,
  };
  const notes = json ? JSON.parse(json) : defaults;
  if (!notes || typeof notes !== 'object' || Array.isArray(notes) ||
      !Object.entries(notes).every(([locale, text]) => /^[a-z]{2,3}(?:-[A-Z]{2}|-[A-Za-z]{4})?$/.test(locale)
        && typeof text === 'string' && text.trim().length > 0 && text.length <= 4000)) {
    throw new Error('TESTFLIGHT_NOTES_JSON must map Apple locale codes to nonempty What to Test notes.');
  }
  return Object.keys(notes).length ? notes : defaults;
}

const { values, positionals } = parseArgs({
  options: {
    version: { type: 'string' }, build: { type: 'string' }, platform: { type: 'string', default: 'ios' }, package: { type: 'string' },
    checksums: { type: 'string' }, report: { type: 'string' }, 'wait-minutes': { type: 'string', default: '30' },
  },
  allowPositionals: true,
});
const [action] = positionals;
const version = values.version ?? '';
const { platform } = values;
const report = { action, version, platform };
const checkpoint = () => values.report
  ? writeFile(values.report, JSON.stringify(report, null, 2) + '\n', { mode: 0o600 })
  : Promise.resolve();

try {
  const wait = Number(values['wait-minutes']);
  if (positionals.length !== 1 || !actions.has(action) || !versionPattern.test(version)
      || !Object.hasOwn(platforms, platform)
      || (values.build && !buildNumberPattern.test(values.build)) || !Number.isInteger(wait) || wait < 1 || wait > 45) {
    throw new Error('Usage: testflight.mjs status|validate|upload|distribute|publish --version X.Y.Z [--platform ios|macos] [--build N] [--package FILE --checksums FILE] [--wait-minutes 30] [--report FILE]');
  }

  const config = JSON.parse(await readFile(new URL('../../src-tauri/tauri.conf.json', import.meta.url), 'utf8'));
  const credentials = {
    keyId: process.env.APPLE_API_KEY?.trim(),
    issuerId: process.env.APPLE_API_ISSUER?.trim(),
    privateKey: process.env.APPLE_API_KEY_P8,
  };
  const client = createAppStoreClient(credentials);
  let buildNumber = values.build;
  let path;
  if (['validate', 'upload', 'publish'].includes(action)) {
    if (!values.package || !values.checksums) throw new Error('Provide the published package and its checksum file.');
    path = resolve(values.package);
    await checkChecksum(path, values.checksums);
    const expected = { bundleId: config.identifier, version, buildNumber };
    buildNumber = platform === 'macos'
      ? verifyMacPackage(path, { ...expected, teamId: process.env.APPLE_TEAM_ID?.trim() })
      : verifyIosPackage(path, expected);
  }
  report.bundleId = config.identifier;
  report.buildNumber = buildNumber;
  const app = await courseApp(client, config.identifier, process.env.TESTFLIGHT_APP_ID?.trim());
  const builds = () => versionBuilds(client, app, version, buildNumber, platforms[platform]);
  const shouldDistribute = action === 'publish' || action === 'distribute';

  if (action === 'status') {
    const rows = await builds();
    report.builds = rows.map(({ id, attributes }) => ({ id, ...attributes }));
    if (rows.length === 1) report.beta = await betaDetails(client, rows[0]);
    report.groups = (await betaGroups(client, app)).map(({ attributes }) => attributes);
  } else if (action === 'validate') {
    report.delivery = await delivery(action, path, credentials, platform);
  } else {
    if (action !== 'distribute') {
      const existing = selectBuild(await builds(), buildNumber);
      if (existing?.attributes.expired || ['FAILED', 'INVALID'].includes(existing?.attributes.processingState)) {
        throw new Error('The existing Apple build cannot be distributed. Publish a new build number.');
      }
      report.delivery = existing ? 'already uploaded' : await delivery('upload', path, credentials, platform);
      console.log(`TestFlight ${platform} upload: ${report.delivery} (${version}, build ${buildNumber})`);
      await checkpoint();
    }
    if (shouldDistribute) {
      const selected = selectGroups(
        await betaGroups(client, app), (process.env.TESTFLIGHT_GROUPS ?? '').split(','),
        process.env.TESTFLIGHT_SUBMIT_EXTERNAL_REVIEW === 'true',
      );
      const build = await waitForBuild(client, app, version, buildNumber, {
        maxWait: wait * 60_000, platform: platforms[platform],
      });
      report.build = { id: build.id, ...build.attributes };
      report.distribution = await distributeBuild(client, build, selected, notesFor(version));
    }
  }
} catch (error) {
  report.error = error.message;
  console.error(report.error);
  process.exitCode = 1;
}

const output = JSON.stringify(report, null, 2) + '\n';
await checkpoint();
console.log(output.trim());
