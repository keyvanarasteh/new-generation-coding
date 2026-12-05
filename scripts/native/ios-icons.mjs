import { readFile, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import sharp from 'sharp';
import { loadIconArtwork } from '../icon-artwork.mjs';

const catalog = process.argv[2] ?? 'src-tauri/gen/apple/Assets.xcassets/AppIcon.appiconset';
const contentsPath = join(catalog, 'Contents.json');
const contents = JSON.parse(await readFile(contentsPath, 'utf8'));
const { apple } = await loadIconArtwork();
const appearances = ['dark', 'tinted'];
const variantFiles = new Set(appearances.map((value) => `AppIcon-${value}-1024.png`));
const defaultImages = contents.images.filter(({ filename }) => !variantFiles.has(filename));
const filenames = new Set(defaultImages.map((image) => image.filename).filter(Boolean));
let hasMarketingIcon = false;

async function render(source, width, height) {
  return sharp(Buffer.from(source)).resize(width, height).removeAlpha().png().toBuffer();
}

for (const name of filenames) {
  if (name !== basename(name) || !name.endsWith('.png')) throw new Error('Unexpected iOS icon filename.');
  const path = join(catalog, name);
  const { width, height } = await sharp(path).metadata();
  if (width === 1024 && height === 1024) hasMarketingIcon = true;
  await writeFile(path, await render(apple.default, width, height));
}

if (!hasMarketingIcon) throw new Error('The iOS asset catalog lacks the 1024×1024 marketing icon.');

for (const value of appearances) {
  const filename = `AppIcon-${value}-1024.png`;
  await writeFile(join(catalog, filename), await render(apple[value], 1024, 1024));
  defaultImages.push({
    appearances: [{ appearance: 'luminosity', value }],
    filename,
    idiom: 'universal',
    platform: 'ios',
    size: '1024x1024',
  });
}

await writeFile(contentsPath, JSON.stringify({ ...contents, images: defaultImages }, null, 2) + '\n');
