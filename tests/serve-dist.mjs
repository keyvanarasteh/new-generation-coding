import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const root = resolve(process.env.TEST_DIST_DIR || 'dist');
const base = process.env.TEST_BASE_PATH;
const port = Number(process.env.TEST_PORT);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (path.startsWith(base)) {
      const file = resolve(root, path.slice(base.length) + (path.endsWith('/') ? 'index.html' : ''));
      if (file.startsWith(root + sep)) {
        let bytes = await readFile(file);
        const headers = { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' };
        if (path === base + 'sw.js') {
          headers['Cache-Control'] = 'no-store';
          if (request.headers.cookie?.split('; ').includes('pwa-test-revision=2')) {
            bytes = Buffer.from(bytes.toString().replace(/const REVISION = "([^"]+)";/, 'const REVISION = "$1-test";'));
          }
        }
        response.writeHead(200, headers).end(bytes);
        return;
      }
    }
  } catch {
    // Treat malformed URLs and missing output files the same during smoke tests.
  }
  response.writeHead(404).end();
}).listen(port, '127.0.0.1');
