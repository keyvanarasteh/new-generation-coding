import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import sharp from 'sharp';
import { loadIconArtwork } from './icon-artwork.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const bundle = join(root, 'branding', 'step-by-step');
const native = join(root, 'src-tauri', 'icons');
const dist = join(root, 'dist');
const art = await loadIconArtwork();

async function write(path, data) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, typeof data === 'string' ? data.replace(/[ \t]+$/gm, '') : data);
}

async function copy(source, target) {
  await mkdir(dirname(target), { recursive: true });
  if (source.endsWith('.svg')) await write(target, await readFile(source, 'utf8'));
  else await cp(source, target, { recursive: true });
}

function layer(svg, id) {
  if (!svg.includes(`id="${id}"`)) throw new Error(`Missing Step by Step layer: ${id}`);
  return svg.replace(/<(?:path|rect) id="([^"]+)"[^>]*\/>/g, (element, name) => name === id ? element : '');
}

const variants = [
  { mode: 'light', glyph: art.logo, tile: art.favicon, background: art.background, ink: '#1d1d1f' },
  { mode: 'dark', glyph: art.logoDark, tile: art.faviconDark, background: art.backgroundDark, ink: '#f5f5f7' },
  { mode: 'mono', glyph: art.monochrome, tile: undefined, background: undefined, ink: '#000000' },
];
for (const { mode, glyph, tile, background, ink } of variants) {
  const target = join(bundle, 'svg', mode);
  const title = `<title>New Generation Coding Step by Step logo, ${mode}</title>`;
  const lockup = glyph.replace(/<svg[^>]*>/, '<svg x="0" y="0" width="112" height="112" viewBox="0 0 64 64">');
  await write(join(target, 'mark.svg'), glyph);
  await write(join(target, 'lockup.svg'), `<svg xmlns="http://www.w3.org/2000/svg" width="452" height="112" viewBox="0 0 452 112" role="img">
  ${title}
  ${lockup}
  <text x="119" y="49" fill="${ink}" font-family="Arial, sans-serif" font-weight="700" font-size="36" letter-spacing="-1">New Generation<tspan x="119" dy="38">Coding</tspan></text>
</svg>
`);
  if (tile) {
    await write(join(target, 'app-icon.svg'), tile);
    await write(join(target, 'layers', '00-background.svg'), `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 64 64"><rect width="64" height="64" fill="${background}"/></svg>\n`);
  }
  await write(join(target, 'layers', '01-steps.svg'), layer(glyph, 'steps'));
  await write(join(target, 'layers', '02-milestone.svg'), layer(glyph, 'milestone'));
}

const web = join(bundle, 'web');
for (const name of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png']) {
  await copy(join(dist, name), join(web, name));
}
for (const name of await readdir(join(dist, 'pwa'))) {
  if (/^(?:favicon|apple-touch-icon|icon-|maskable-|safari-pinned-tab)/.test(name)) {
    await copy(join(dist, 'pwa', name), join(web, name));
  }
}

const apple = join(bundle, 'apple');
const catalog = join(apple, 'Assets.xcassets');
const appIcon = join(catalog, 'AppIcon.appiconset');
const info = { author: 'xcode', version: 1 };
await write(join(catalog, 'Contents.json'), JSON.stringify({ info }, null, 2) + '\n');
await write(join(appIcon, 'Contents.json'), JSON.stringify({
  images: [{ filename: 'AppIcon-1024.png', idiom: 'universal', platform: 'ios', size: '1024x1024' }],
  info,
}, null, 2) + '\n');
await sharp(Buffer.from(art.apple.default)).resize(1024, 1024).removeAlpha().png().toFile(join(appIcon, 'AppIcon-1024.png'));
const ios = spawnSync(process.execPath, [join(root, 'scripts/native/ios-icons.mjs'), appIcon], { stdio: 'inherit' });
if (ios.error) throw ios.error;
if (ios.status !== 0) throw new Error('The iOS icon catalog export failed.');

function srgb(hex) {
  const channels = [1, 3, 5].map((at) => (parseInt(hex.slice(at, at + 2), 16) / 255).toFixed(8)).join(',');
  return { solid: `srgb:${channels},1.0` };
}

function appearances(defaultColor, darkColor, tintedColor) {
  return [
    { value: srgb(defaultColor) },
    { appearance: 'dark', value: srgb(darkColor) },
    { appearance: 'tinted', value: srgb(tintedColor) },
  ];
}

const composer = join(apple, 'StepByStep.icon');
const composerLayers = [];
for (const [name, colors] of [
  ['steps', ['#1d1d1f', '#f5f5f7', '#f5f5f7']],
  ['milestone', ['#0071e3', '#2997ff', '#d2d2d7']],
]) {
  const filename = `${name}.svg`;
  await write(join(composer, 'Assets', filename), layer(art.logo, name));
  composerLayers.push({ name, 'image-name': filename, glass: true, 'fill-specializations': appearances(...colors) });
}
await write(join(composer, 'icon.json'), JSON.stringify({
  'fill-specializations': appearances(art.background, art.backgroundDark, art.backgroundDark),
  groups: [{ name: 'Step by Step', layers: composerLayers }],
  'supported-platforms': { squares: 'shared' },
}, null, 2) + '\n');

const android = join(bundle, 'android');
await copy(join(native, 'android'), join(android, 'res'));
for (const file of ['foreground.svg', 'monochrome.svg']) {
  await copy(join(native, 'source', file), join(android, file));
}
await write(join(android, 'foreground-dark.svg'), art.logoDark.replace(/(<svg[^>]*>)([\s\S]*)(<\/svg>)/,
  '$1<g transform="translate(8.96 8.96) scale(.72)">$2</g>$3'));
const { data: pixels } = await sharp(Buffer.from(art.apple.default)).resize(512, 512).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
await sharp(pixels, { raw: { width: 512, height: 512, channels: 4 } }).png().toFile(join(android, 'play-store-512.png'));

const desktop = join(bundle, 'desktop');
for (const file of (await readdir(native)).filter((name) => /\.(?:icns|ico|png)$/.test(name))) {
  await copy(join(native, file), join(desktop, file));
}

const preview = [art.apple.default, art.apple.dark, art.apple.tinted].map((icon) =>
  sharp(Buffer.from(icon)).resize(146, 146).png().toBuffer());
const faviconSamples = [16, 32, 48].map((size) =>
  readFile(join(web, `favicon-${size}.png`)));
const images = await Promise.all([...preview, ...faviconSamples]);
const labels = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="820" height="268">
  <g font-family="Arial, sans-serif" font-size="16" fill="#1d1d1f">
    <text x="26" y="36" font-size="21" font-weight="bold">Step by Step · New Generation Coding</text>
    <text x="26" y="237">Light</text><text x="195" y="237">Dark</text><text x="364" y="237">Tinted</text>
    <text x="575" y="237">16 px</text><text x="635" y="237">32 px</text><text x="711" y="237">48 px</text>
  </g>
</svg>`);
await sharp({ create: { width: 820, height: 268, channels: 3, background: '#f5f5f7' } })
  .composite([
    ...images.map((input, index) => ({
      input,
      left: [26, 195, 364, 575, 635, 711][index],
      top: [63, 63, 63, 193, 177, 161][index],
    })),
    { input: labels, left: 0, top: 0 },
  ]).png().toFile(join(root, 'docs', 'media', 'course-icons.png'));
