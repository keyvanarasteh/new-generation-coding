import { defineConfig } from 'astro/config';
import { coursePwa } from './scripts/build-pwa.mjs';

export default defineConfig({
  output: 'static',
  integrations: [coursePwa()],
  trailingSlash: 'always',
  site: process.env.SITE_ORIGIN || undefined,
  base: process.env.SITE_BASE || '/',
});
