import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

const [, , source = 'dist-native', output = 'release-assets'] = process.argv;
const config = JSON.parse(readFileSync('src-tauri/tauri.conf.json', 'utf8'));
const files = {};
const sha256 = (bytes, format = 'hex') => createHash('sha256').update(bytes).digest(format);
const allowed = /^(?:(?:[a-z0-9-]+\/)*index\.html|_astro\/[A-Za-z0-9_.-]+\.(?:css|js|woff2)|fixtures\/[a-z0-9-]+\.json|favicon\.svg|license\.txt|vazirmatn-ofl\.txt)$/;

for (const entry of readdirSync(source, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = join(entry.parentPath, entry.name);
  const name = relative(source, file).replaceAll('\\', '/');
  if (!allowed.test(name)) continue;
  const bytes = readFileSync(file);
  const scripts = name.endsWith('.html')
    ? [...bytes.toString().matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)]
      .map(([, body]) => body.replace(/\r\n?/g, '\n'))
      .filter(Boolean)
      .map((body) => `'sha256-${sha256(body, 'base64')}'`)
    : [];
  files[name] = { bytes: bytes.toString('base64'), sha256: sha256(bytes), scripts };
}

for (const name of ['index.html', 'tr/index.html', 'fa/index.html']) {
  if (!files[name]) throw new Error(`Missing bundled home page: ${name}`);
}

const archive = gzipSync(JSON.stringify(files));
if (archive.length > 40 * 1024 * 1024) throw new Error('Course archive exceeds the app download limit.');
const tag = `native-v${config.version}`;
const { GITHUB_SERVER_URL: origin, GITHUB_REPOSITORY: repository } = process.env;
if (!origin || !repository) throw new Error('Missing GitHub release origin.');
mkdirSync(output, { recursive: true });
writeFileSync(join(output, 'course-content.json.gz'), archive);
writeFileSync(join(output, 'course-content-index.json'), JSON.stringify({
  schemaVersion: 1,
  version: config.version,
  minimumAppVersion: '0.1.2',
  url: `${origin}/${repository}/releases/download/${tag}/course-content.json.gz`,
  size: archive.length,
  sha256: sha256(archive),
}) + '\n');
