import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { iconInk } from '../src/pwa/assets.mjs';

const source = resolve('public/favicon.svg');
const readMaster = readFile(source, 'utf8');
const tile = /<rect id="tile"[^>]* fill="(#[0-9a-f]{6})"\/>/;
const accent = '#0071e3';
const dark = { background: '#161617', steps: '#f5f5f7', milestone: '#2997ff' };
const tinted = { background: '#161617', steps: '#f5f5f7', milestone: '#d2d2d7' };

export async function loadIconArtwork() {
  const favicon = await readMaster;
  const background = favicon.match(tile)?.[1];
  if (!background || !favicon.includes(`stroke="${iconInk}"`) || !favicon.includes(`fill="${accent}"`)) {
    throw new Error('The Step by Step master is missing its tile, steps, or milestone palette.');
  }

  const glyph = favicon.replace(tile, '');
  const recolor = (steps, milestone) => glyph.replaceAll(iconInk, steps).replaceAll(accent, milestone);
  const compose = (colors, rounded = false) => {
    const rectangle = `<rect width="64" height="64"${rounded ? ' rx="14"' : ''} fill="${colors.background}"/>`;
    return recolor(colors.steps, colors.milestone)
      .replace(/(<svg[^>]*>)/, `$1\n  ${rectangle}`);
  };
  const light = { background, steps: iconInk, milestone: accent };

  return {
    favicon,
    faviconDark: compose(dark, true),
    glyph,
    background,
    backgroundDark: dark.background,
    logo: glyph,
    logoDark: recolor(dark.steps, dark.milestone),
    monochrome: recolor('#000000', '#000000'),
    apple: {
      default: compose(light),
      dark: compose(dark),
      tinted: compose(tinted),
    },
  };
}
