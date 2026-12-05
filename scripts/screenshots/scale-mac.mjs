// Scales one 16:10 window capture to the smallest accepted Mac App Store size that is at least as wide.
import { renameSync } from 'node:fs';
import { basename } from 'node:path';
import sharp from 'sharp';

const sizes = [[1280, 800], [1440, 900], [2560, 1600], [2880, 1800]];
const [file] = process.argv.slice(2);
const { width, height } = await sharp(file).metadata();
if (width * 10 !== height * 16) throw new Error(`${basename(file)}: ${width}x${height} is not a 16:10 window capture.`);
const target = sizes.find(([w]) => w >= width) ?? sizes.at(-1);
if (target[0] !== width) {
  await sharp(file).resize(target[0], target[1], { kernel: 'lanczos3' }).png().toFile(`${file}.tmp`);
  renameSync(`${file}.tmp`, file);
}
