import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { faviconSizes, launchImages, manifestIcons, theme, touchSizes } from '../src/pwa/assets.mjs';
import { loadIconArtwork } from './icon-artwork.mjs';

const workerSource = new URL('../src/pwa/worker.js', import.meta.url);

async function image(width, height, mark, fraction, background) {
  const size = Math.round(Math.min(width, height) * fraction);
  const overlay = await sharp(Buffer.from(mark))
    .resize(size, size).png().toBuffer();
  return sharp({ create: { width, height, channels: 4, background } })
    .composite([{ input: overlay, gravity: 'centre' }])
    .png({ compressionLevel: 9, palette: true })
    .toBuffer();
}

// ICO stores the same small PNGs in a container that legacy favicon consumers understand.
function ico(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  for (const [index, { size, png }] of images.entries()) {
    const entry = 6 + index * 16;
    header[entry] = size;
    header[entry + 1] = size;
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  }
  return Buffer.concat([header, ...images.map(({ png }) => png)]);
}

async function generateIcons(root) {
  const folder = join(root, 'pwa');
  const launchFolder = join(folder, 'startup');
  await mkdir(launchFolder, { recursive: true });
  const { favicon, faviconDark, glyph, background, logo, logoDark, monochrome, apple } = await loadIconArtwork();
  const opaque = [...manifestIcons, ...touchSizes.map((size) => ({ file: `apple-touch-icon-${size}.png`, size }))];

  for (const { file, size, purpose } of opaque) {
    const icon = purpose === 'maskable'
      ? await image(size, size, glyph, 0.9, background)
      : await sharp(Buffer.from(apple.default)).resize(size, size).removeAlpha().png().toBuffer();
    await writeFile(join(folder, file), icon);
  }
  const favicons = [];
  for (const size of faviconSizes) {
    const png = await sharp(Buffer.from(favicon)).resize(size, size).png().toBuffer();
    favicons.push({ size, png });
    await writeFile(join(folder, `favicon-${size}.png`), png);
    const darkPng = await sharp(Buffer.from(faviconDark)).resize(size, size).png().toBuffer();
    await writeFile(join(folder, `favicon-${size}-dark.png`), darkPng);
  }
  await writeFile(join(root, 'favicon.ico'), ico(favicons));
  await writeFile(join(root, 'apple-touch-icon.png'), await readFile(join(folder, 'apple-touch-icon-180.png')));
  await writeFile(join(folder, 'safari-pinned-tab.svg'), monochrome);
  await writeFile(join(folder, 'brand-mark.svg'), logo);
  await writeFile(join(folder, 'brand-mark-dark.svg'), logoDark);
  await writeFile(join(folder, 'favicon-dark.svg'), faviconDark);

  for (const { width, height, file, mode } of launchImages) {
    await writeFile(join(launchFolder, file), await image(width, height, mode === 'dark' ? faviconDark : favicon, 0.21, theme[mode]));
  }
}

async function releaseFiles(root, prefix = '') {
  const entries = await readdir(join(root, prefix), { withFileTypes: true });
  const selected = [];
  for (const entry of entries) {
    const relative = prefix + entry.name;
    if (entry.isDirectory() && relative !== 'pwa/startup') {
      selected.push(...await releaseFiles(root, relative + '/'));
    } else if (entry.isFile() && (
      relative.endsWith('index.html') || relative.endsWith('.webmanifest') ||
      relative.startsWith('_astro/') || relative.startsWith('pwa/') ||
      (relative.startsWith('fixtures/') && relative.endsWith('.json')) ||
      ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'license.txt', 'vazirmatn-ofl.txt'].includes(relative)
    )) {
      selected.push(relative);
    }
  }
  return selected;
}

export function coursePwa() {
  return {
    name: 'course-pwa',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        await generateIcons(root);
        const worker = await readFile(workerSource, 'utf8');
        const hash = createHash('sha256').update(worker);
        const files = (await releaseFiles(root)).sort();
        for (const file of files) hash.update(file).update(await readFile(join(root, file)));
        const routes = files.map((file) => file.replace(/(?:^|\/)index\.html$/, (part) => part.startsWith('/') ? '/' : ''));
        const revision = hash.digest('hex').slice(0, 20);
        await writeFile(join(root, 'sw.js'), `const REVISION = ${JSON.stringify(revision)};\nconst RELEASE = ${JSON.stringify(routes)};\n${worker}`);
        logger.info(`PWA ready with ${routes.length} offline resources and ${launchImages.length} Apple launch images.`);
      },
    },
  };
}
