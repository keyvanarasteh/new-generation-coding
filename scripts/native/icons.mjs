import { spawnSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { loadIconArtwork } from '../icon-artwork.mjs';

const iconRoot = new URL('../../src-tauri/icons/', import.meta.url);
const sources = new URL('source/', iconRoot);
const cli = fileURLToPath(new URL('../../node_modules/@tauri-apps/cli/tauri.js', import.meta.url));
const { glyph, logoDark, monochrome, background, backgroundDark, faviconDark } = await loadIconArtwork();
const manifest = {
  default: '../../../public/favicon.svg',
  bg_color: background,
  android_fg: 'foreground.svg',
  android_monochrome: 'monochrome.svg',
};

function insetAndroidLayer(svg) {
  // The stair outline and milestone must fit inside the 66 dp safe circle on the 108 dp layer.
  return svg.replace(/(<svg[^>]*>)([\s\S]*)(<\/svg>)/,
    '$1<g transform="translate(8.96 8.96) scale(.72)">$2</g>$3');
}

await mkdir(sources, { recursive: true });
await Promise.all([
  writeFile(new URL('foreground.svg', sources), insetAndroidLayer(glyph)),
  writeFile(new URL('monochrome.svg', sources), insetAndroidLayer(monochrome)),
  writeFile(new URL('icons.json', sources), JSON.stringify(manifest)),
]);

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return false;
  }
}

const launcher = 'mipmap-anydpi-v26/ic_launcher.xml';
async function generatePortableIcons() {
  const stage = await mkdtemp(fileURLToPath(new URL('.portable-', iconRoot)));
  try {
    const result = spawnSync(process.execPath, [cli, 'icon', fileURLToPath(new URL('icons.json', sources)), '--output', stage], { stdio: 'inherit' });
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error(`Tauri icon generation exited with status ${result.status}`);

    const android = await exists(join(stage, 'android', launcher));
    const ios = await exists(join(stage, 'ios'));
    for (const entry of await readdir(stage)) {
      await cp(join(stage, entry), join(fileURLToPath(iconRoot), entry), { recursive: true });
    }
    return { android, ios };
  } finally {
    await rm(stage, { recursive: true, force: true });
  }
}

// Tauri can send icons directly to an initialized native project even with --output.
const portable = await generatePortableIcons();
const androidProject = new URL('../../src-tauri/gen/android/app/src/main/res/', import.meta.url);
const portableAndroid = new URL('android/', iconRoot);
const android = fileURLToPath(portable.android ? portableAndroid : androidProject);
const adaptive26 = join(android, 'mipmap-anydpi-v26');
const adaptive33 = join(android, 'mipmap-anydpi-v33');
const adaptive = await readFile(join(adaptive26, 'ic_launcher.xml'), 'utf8');
const withoutMonochrome = adaptive.replace(/^\s*<monochrome[^\n]*\n/m, '\n');
await mkdir(adaptive33, { recursive: true });
for (const name of ['ic_launcher.xml', 'ic_launcher_round.xml']) {
  await writeFile(join(adaptive26, name), withoutMonochrome);
  await writeFile(join(adaptive33, name), adaptive);
}

const night = join(android, 'values-night');
await mkdir(night, { recursive: true });
await writeFile(join(night, 'ic_launcher_background.xml'),
  `<resources><color name="ic_launcher_background">${backgroundDark}</color></resources>\n`);
const darkForeground = insetAndroidLayer(logoDark);
const roundDark = faviconDark.replace('rx="14"', 'rx="32"');
for (const density of (await readdir(android)).filter((name) => /^mipmap-[a-z]+dpi$/.test(name) && name !== 'mipmap-anydpi')) {
  const folder = join(android, density.replace('mipmap-', 'mipmap-night-'));
  await mkdir(folder, { recursive: true });
  for (const [file, art] of [
    ['ic_launcher.png', faviconDark],
    ['ic_launcher_round.png', roundDark],
    ['ic_launcher_foreground.png', darkForeground],
  ]) {
    const { width, height } = await sharp(join(android, density, file)).metadata();
    await sharp(Buffer.from(art)).resize(width, height).png().toFile(join(folder, file));
  }
}

if (portable.android && await exists(androidProject)) {
  await cp(portableAndroid, androidProject, { recursive: true });
}
const iosProject = new URL('../../src-tauri/gen/apple/Assets.xcassets/AppIcon.appiconset/', import.meta.url);
const portableIos = new URL('ios/', iconRoot);
if (portable.ios && await exists(iosProject)) {
  await cp(portableIos, iosProject, { recursive: true });
}
