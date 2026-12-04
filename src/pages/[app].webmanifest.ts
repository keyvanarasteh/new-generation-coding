import { locales, type Locale } from '../content';
import { manifestIcons, theme } from '../pwa/assets.mjs';
import { pwaCopy } from '../pwa/copy';
import { visualCopy } from '../content/visual-copy';

export const getStaticPaths = () => (Object.keys(locales) as Locale[]).map((locale) => ({
  params: { app: locale === 'en' ? 'manifest' : `manifest-${locale}` },
  props: { locale },
}));

export function GET({ props }: { props: { locale: Locale } }) {
  const { locale } = props;
  const { copy, direction } = locales[locale];
  const base = import.meta.env.BASE_URL.replace(/\/$/, '') + '/';
  const home = locale === 'en' ? base : `${base}${locale}/`;
  const icons = manifestIcons.map(({ file, size, purpose }) => ({
    src: `${base}pwa/${file}`,
    sizes: `${size}x${size}`,
    type: 'image/png',
    purpose,
  }));

  return new Response(JSON.stringify({
    id: base,
    scope: base,
    start_url: home,
    name: copy.brand,
    short_name: pwaCopy[locale].shortName,
    description: copy.description,
    lang: locale,
    dir: direction,
    display: 'standalone',
    background_color: theme.light,
    theme_color: theme.light,
    categories: ['education'],
    icons,
    shortcuts: [
      { name: copy.curriculum, url: home + '#curriculum', icons: [icons[0]] },
      { name: visualCopy[locale].pilot, url: home + '#pilot-title', icons: [icons[0]] },
    ],
  }), { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } });
}
