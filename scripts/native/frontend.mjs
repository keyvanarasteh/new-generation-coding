import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const astro = fileURLToPath(new URL('../../node_modules/astro/bin/astro.mjs', import.meta.url));
const result = spawnSync(process.execPath, [astro, 'build', '--outDir', 'dist-native'], {
  stdio: 'inherit',
  env: { ...process.env, PUBLIC_NATIVE_APP: '1', SITE_BASE: '/', SITE_ORIGIN: '', PAGES_GA4_MEASUREMENT_ID: '' },
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
