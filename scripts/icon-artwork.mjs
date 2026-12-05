import { readFile } from 'node:fs/promises';
import { iconInk } from '../src/pwa/assets.mjs';

const source = new URL('../public/favicon.svg', import.meta.url);
const tile = /<rect id="tile"[^>]* fill="(#[0-9a-f]{6})"\/>/;
const mark = '#f7f5ed';
const accent = '#f3e4ac';

export async function loadIconArtwork() {
  const favicon = await readFile(source, 'utf8');
  const background = favicon.match(tile)?.[1];
  if (background !== iconInk) throw new Error('The course icon tile must match the pinned-tab color.');
  const glyph = favicon.replace(tile, '');

  return {
    favicon,
    glyph,
    background,
    logo: glyph.replaceAll(mark, background).replaceAll(accent, '#765517'),
    monochrome: glyph.replaceAll(mark, '#000000').replaceAll(accent, '#000000'),
    apple: {
      default: appleTile(favicon, background),
      dark: appleTile(favicon, '#272d37'),
      tinted: appleTile(favicon, '#161616')
        .replaceAll(mark, '#f0f0f0')
        .replaceAll(accent, '#d0d0d0'),
    },
  };
}

function appleTile(favicon, background) {
  return favicon.replace(tile, `<rect width="64" height="64" fill="${background}"/>`);
}
