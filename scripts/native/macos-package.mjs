import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildNumberPattern } from './ios-package.mjs';

const run = (command, args, options = {}) =>
  execFileSync(command, args, { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024, ...options });
const plist = (input) => JSON.parse(run('plutil', ['-convert', 'json', '-o', '-', '-'], { input }));

export function checkMacMetadata({ info, entitlements, architectures }, { bundleId, version, buildNumber, teamId }) {
  if (info.CFBundleIdentifier !== bundleId || info.CFBundleShortVersionString !== version ||
      !buildNumberPattern.test(info.CFBundleVersion ?? '') ||
      (buildNumber && info.CFBundleVersion !== buildNumber)) {
    throw new Error('The macOS app bundle identifier, version, or build number does not match this release.');
  }
  if (info.ITSAppUsesNonExemptEncryption !== false) {
    throw new Error('The macOS app must declare ITSAppUsesNonExemptEncryption as false.');
  }
  if (!['arm64', 'x86_64'].every((architecture) => architectures.includes(architecture))) {
    throw new Error('The macOS App Store build must contain both arm64 and x86_64.');
  }
  if (entitlements['com.apple.security.app-sandbox'] !== true) {
    throw new Error('The macOS App Store build must enable App Sandbox.');
  }
  if (entitlements['com.apple.application-identifier'] !== `${teamId}.${bundleId}` ||
      entitlements['com.apple.developer.team-identifier'] !== teamId) {
    throw new Error('The signed application identifier does not match the Apple team and bundle identifier.');
  }
  return info.CFBundleVersion;
}

export function verifyMacApp(app, expected) {
  run('codesign', ['--verify', '--deep', '--strict', app]);
  if (!existsSync(join(app, 'Contents/embedded.provisionprofile'))) {
    throw new Error('The macOS app has no embedded provisioning profile.');
  }
  if (!existsSync(join(app, 'Contents/Resources/PrivacyInfo.xcprivacy'))) {
    throw new Error('The macOS app has no privacy manifest.');
  }
  const info = plist(readFileSync(join(app, 'Contents/Info.plist')));
  const entitlements = plist(run('codesign', ['-d', '--entitlements', '-', '--xml', app], { stdio: ['ignore', 'pipe', 'pipe'] }));
  const architectures = run('lipo', ['-archs', join(app, 'Contents/MacOS', info.CFBundleExecutable)]).trim().split(/\s+/);
  return checkMacMetadata({ info, entitlements, architectures }, expected);
}

export function verifyMacPackage(path, expected) {
  // pkgutil exits non-zero for an unsigned or untrusted installer.
  const signature = run('pkgutil', ['--check-signature', path]);
  if (!signature.includes(`(${expected.teamId})`) || !/3rd Party Mac Developer Installer|Mac Installer Distribution/.test(signature)) {
    throw new Error('The installer package is not signed for Mac App Store delivery by the expected team.');
  }
  const directory = mkdtempSync(join(process.env.RUNNER_TEMP ?? tmpdir(), 'ngc-pkg-'));
  try {
    const expanded = join(directory, 'expanded');
    run('pkgutil', ['--expand-full', path, expanded]);
    const apps = readdirSync(expanded, { recursive: true })
      .filter((entry) => /(^|\/)Payload\/(Applications\/)?[^/]+\.app$/.test(entry));
    if (apps.length !== 1) throw new Error('Expected exactly one app in the installer package.');
    const app = join(expanded, apps[0]);
    // codesign prints the certificate chain on stderr.
    const details = spawnSync('codesign', ['-dvv', app], { encoding: 'utf8' }).stderr ?? '';
    if (!/^Authority=(Apple Distribution|3rd Party Mac Developer Application): /m.test(details)) {
      throw new Error('The app is not signed with a Mac App Store distribution certificate.');
    }
    return verifyMacApp(app, expected);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [path, buildNumber] = process.argv.slice(2);
  const config = JSON.parse(readFileSync('src-tauri/tauri.conf.json', 'utf8'));
  const expected = { bundleId: config.identifier, version: config.version, buildNumber, teamId: process.env.APPLE_TEAM_ID };
  const verify = path.endsWith('.pkg') ? verifyMacPackage : verifyMacApp;
  console.log(`Verified macOS ${config.version} build ${verify(path, expected)}.`);
}
