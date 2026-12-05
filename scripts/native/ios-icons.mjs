import { readFile, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import sharp from 'sharp';
import { theme } from '../../src/pwa/assets.mjs';

const catalog = process.argv[2] ?? 'src-tauri/gen/apple/Assets.xcassets/AppIcon.appiconset';
const { images } = JSON.parse(await readFile(join(catalog, 'Contents.json'), 'utf8'));
const filenames = new Set(images.map((image) => image.filename).filter(Boolean));
let hasMarketingIcon = false;

for (const name of filenames) {
  if (name !== basename(name) || !name.endsWith('.png')) throw new Error('Unexpected iOS icon filename.');
  const path = join(catalog, name);
  const opaque = await sharp(path).flatten({ background: theme.brand }).removeAlpha().png().toBuffer();
  const { width, height, hasAlpha } = await sharp(opaque).metadata();
  if (hasAlpha) throw new Error(`The iOS icon ${name} still has an alpha channel.`);
  if (width === 1024 && height === 1024) hasMarketingIcon = true;
  await writeFile(path, opaque);
}

if (!hasMarketingIcon) throw new Error('The iOS asset catalog lacks the 1024×1024 marketing icon.');
