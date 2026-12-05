import { defineConfig } from 'astro/config';
import { coursePwa } from './scripts/build-pwa.mjs';

export default defineConfig({
  output: 'static',
  integrations: process.env.PUBLIC_NATIVE_APP === '1' ? [] : [coursePwa()],
  trailingSlash: 'always',
  site: process.env.SITE_ORIGIN || undefined,
  base: process.env.SITE_BASE || '/',
});
