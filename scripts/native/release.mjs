import { createHash } from 'node:crypto';
import { copyFileSync, createReadStream, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { verifyIosPackage } from './ios-package.mjs';

const config = JSON.parse(readFileSync('src-tauri/tauri.conf.json', 'utf8'));
const prefix = 'New-Generation-Coding';
const expectedTag = `native-v${config.version}`;
const desktop = {
  'darwin-aarch64': [
    ['.dmg', 'macOS-arm64.dmg'],
    ['.app.tar.gz', 'macOS-arm64.app.tar.gz'],
  ],
  'darwin-x86_64': [
    ['.dmg', 'macOS-x64.dmg'],
    ['.app.tar.gz', 'macOS-x64.app.tar.gz'],
  ],
  'windows-x86_64': [['-setup.exe', 'Windows-x64-setup.exe']],
  'linux-x86_64': [['.AppImage', 'Linux-x64.AppImage'], ['.deb', 'Linux-x64.deb']],
};
const updaterFiles = {
  'darwin-aarch64': 'macOS-arm64.app.tar.gz',
  'darwin-x86_64': 'macOS-x64.app.tar.gz',
  'windows-x86_64': 'Windows-x64-setup.exe',
  'linux-x86_64': 'Linux-x64.AppImage',
};

function files(root) {
  return readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));
}

function copyOne(candidates, suffix, name, signature = false) {
  const matches = candidates.filter((file) => file.endsWith(suffix));
  if (matches.length !== 1) throw new Error(`Expected one ${suffix}, found ${matches.length}`);
  mkdirSync('native-artifacts', { recursive: true });
  const destination = join('native-artifacts', `${prefix}-${name}`);
  copyFileSync(matches[0], destination);
  if (signature) copyFileSync(matches[0] + '.sig', destination + '.sig');
}

const [command, target, folder] = process.argv.slice(2);

switch (command) {
  case 'version': {
    const cargo = readFileSync('src-tauri/Cargo.toml', 'utf8');
    if (!/^\d+\.\d+\.\d+$/.test(config.version) || !cargo.includes(`\nversion = "${config.version}"\n`)) {
      throw new Error('The Tauri and Cargo versions must match and use stable SemVer.');
    }
    if (process.env.GITHUB_REF_TYPE === 'tag' && process.env.GITHUB_REF_NAME !== expectedTag) {
      throw new Error(`Tag must be ${expectedTag}.`);
    }
    break;
  }
  case 'check-promotion': {
    if (!target) break;
    const previous = /^native-v(\d+\.\d+\.\d+)$/.exec(target);
    if (!previous) throw new Error(`The current latest release is not a native release: ${target}.`);
    const parts = (version) => version.split('.').map(Number);
    const current = parts(config.version);
    const comparison = parts(previous[1]).map((value, index) => current[index] - value).find(Boolean);
    if (comparison === undefined || comparison < 0) throw new Error(`Version must be newer than ${target}.`);
    break;
  }
  case 'desktop-config': {
    const publicKey = process.env.TAURI_UPDATER_PUBLIC_KEY?.trim();
    if (!publicKey || !process.env.TAURI_SIGNING_PRIVATE_KEY) throw new Error('Configure the Tauri signing key pair.');
    const { GITHUB_SERVER_URL: server, GITHUB_REPOSITORY: repository } = process.env;
    if (!server || !repository) throw new Error('GitHub release origin is missing.');
    writeFileSync('src-tauri/target/release.conf.json', JSON.stringify({
      bundle: { createUpdaterArtifacts: true },
      plugins: {
        updater: {
          pubkey: publicKey,
          endpoints: [`${server}/${repository}/releases/latest/download/latest.json`],
        },
      },
    }));
    break;
  }
  case 'stage-desktop': {
    const release = process.env.GITHUB_REF_TYPE === 'tag';
    const candidates = files(folder).filter((file) =>
      basename(file).startsWith(`${config.productName}_`) ||
      (target.startsWith('darwin-') && basename(file) === `${config.productName}.app.tar.gz`));
    for (const [suffix, name] of desktop[target]) {
      if (!release && suffix === '.app.tar.gz') continue;
      copyOne(candidates, suffix, name, release && updaterFiles[target] === name);
    }
    break;
  }
  case 'stage-android': {
    const candidates = files('src-tauri/gen/android/app/build/outputs');
    const release = process.env.GITHUB_REF_TYPE === 'tag';
    copyOne(candidates, release ? '-release.apk' : '-debug.apk', 'Android.apk');
    if (release) {
      copyOne(candidates, '.aab', 'Android.aab');
      const { GITHUB_SERVER_URL: server, GITHUB_REPOSITORY: repository } = process.env;
      if (!server || !repository) throw new Error('GitHub release origin is missing.');
      const asset = `${prefix}-Android.apk`;
      const apk = join('native-artifacts', asset);
      const checksum = createHash('sha256');
      for await (const block of createReadStream(apk)) checksum.update(block);
      const metadata = {
        schemaVersion: 1,
        version: config.version,
        packageName: config.identifier,
        url: `${server}/${repository}/releases/download/${expectedTag}/${asset}`,
        sha256: checksum.digest('hex'),
        size: statSync(apk).size,
      };
      writeFileSync('native-artifacts/android-update.json', JSON.stringify(metadata, null, 2) + '\n');
    }
    break;
  }
  case 'stage-ios': {
    copyOne(files('src-tauri/gen/apple'), '.ipa', 'iOS.ipa');
    const build = verifyIosPackage(join('native-artifacts', `${prefix}-iOS.ipa`), {
      bundleId: config.identifier, version: config.version, buildNumber: process.env.GITHUB_RUN_NUMBER,
      requireExportDeclaration: true,
    });
    console.log(`Verified iOS ${config.version} build ${build}.`);
    break;
  }
  case 'manifest': {
    const { GITHUB_SERVER_URL: server, GITHUB_REPOSITORY: repository } = process.env;
    const platforms = {};
    for (const [platform, name] of Object.entries(updaterFiles)) {
      const asset = `${prefix}-${name}`;
      const signature = readFileSync(join(folder, asset + '.sig'), 'utf8').trim();
      if (!signature) throw new Error(`Missing updater signature for ${platform}.`);
      if (!statSync(join(folder, asset)).size) throw new Error(`Empty update artifact for ${platform}.`);
      platforms[platform] = { signature, url: `${server}/${repository}/releases/download/${expectedTag}/${asset}` };
    }
    const expected = [...Object.values(desktop).flatMap((items) => items.map(([, name]) => name)),
      'Android.apk', 'Android.aab', 'iOS.ipa'];
    const stagedAssets = new Set(files(folder).map((file) => basename(file)));
    const required = [...expected.map((name) => `${prefix}-${name}`), 'android-update.json', 'android-update.json.sig',
      'course-content.json.gz', 'course-content-index.json', 'course-content-index.json.sig'];
    for (const name of required) {
      if (!stagedAssets.has(name)) {
        throw new Error(`Missing release asset ${name}.`);
      }
    }
    writeFileSync(join(folder, 'latest.json'), JSON.stringify({
      version: config.version, notes: 'Course and app updates.', pub_date: new Date().toISOString(), platforms,
    }, null, 2) + '\n');
    break;
  }
  default:
    throw new Error(`Unknown native release command: ${command}`);
}
