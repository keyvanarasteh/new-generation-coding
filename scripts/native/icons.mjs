import { spawnSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { loadIconArtwork } from '../icon-artwork.mjs';

const sources = new URL('../../src-tauri/icons/source/', import.meta.url);
const cli = fileURLToPath(new URL('../../node_modules/@tauri-apps/cli/tauri.js', import.meta.url));
const { glyph, monochrome, background } = await loadIconArtwork();
const manifest = {
  default: '../../../public/favicon.svg',
  bg_color: background,
  android_fg: 'foreground.svg',
  android_monochrome: 'monochrome.svg',
};

function insetAndroidLayer(svg) {
  // The Q's diagonal tail must fit inside the 66 dp safe circle on the 108 dp layer.
  return svg.replace(/(<svg[^>]*>)([\s\S]*)(<\/svg>)/,
    '$1<g transform="translate(8.96 8.96) scale(.72)">$2</g>$3');
}

await mkdir(sources, { recursive: true });
await Promise.all([
  writeFile(new URL('foreground.svg', sources), insetAndroidLayer(glyph)),
  writeFile(new URL('monochrome.svg', sources), insetAndroidLayer(monochrome)),
  writeFile(new URL('icons.json', sources), JSON.stringify(manifest)),
]);

const result = spawnSync(process.execPath, [cli, 'icon', fileURLToPath(new URL('icons.json', sources))], { stdio: 'inherit' });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
