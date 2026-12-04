import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const root = resolve('dist');
const base = process.env.TEST_BASE_PATH;
const port = Number(process.env.TEST_PORT);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
};

createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (path.startsWith(base)) {
      const file = resolve(root, path.slice(base.length) + (path.endsWith('/') ? 'index.html' : ''));
      if (file.startsWith(root + sep)) {
        const bytes = await readFile(file);
        response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' }).end(bytes);
        return;
      }
    }
  } catch {
    // Treat malformed URLs and missing output files the same during smoke tests.
  }
  response.writeHead(404).end();
}).listen(port, '127.0.0.1');
