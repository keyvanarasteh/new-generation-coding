// Validates one raw capture, strips alpha for App Store upload, and records it.
import { appendFileSync, readFileSync, renameSync } from 'node:fs';
import { basename } from 'node:path';
import sharp from 'sharp';

const sizes = {
  mac: ['1280x800', '1440x900', '2560x1600', '2880x1800'],
  iphone: ['1320x2868', '1290x2796'],
  ipad: ['2064x2752', '2048x2732'],
};
const [file, family, device, screenId, manifest] = process.argv.slice(2);
const screens = JSON.parse(readFileSync(new URL('./screens.json', import.meta.url), 'utf8'));
const screen = screens.find((item) => item.id === screenId);
const { width, height } = await sharp(file).metadata();
if (!screen || !sizes[family]?.includes(`${width}x${height}`)) {
  throw new Error(`${basename(file)}: ${width}x${height} is not an accepted ${family} screenshot size.`);
}
const image = sharp(file).flatten({ background: '#ffffff' }).removeAlpha();
const { channels } = await image.clone().stats();
if (channels.every((channel) => channel.stdev < 2)) throw new Error(`${basename(file)} is blank.`);
await image.png().toFile(`${file}.tmp`);
renameSync(`${file}.tmp`, file);
const { version } = JSON.parse(readFileSync('src-tauri/tauri.conf.json', 'utf8'));
appendFileSync(manifest, JSON.stringify({
  file: basename(file), screen: screenId, locale: screen.locale, family, device, width, height,
  commit: process.env.GITHUB_SHA, version,
}) + '\n');
