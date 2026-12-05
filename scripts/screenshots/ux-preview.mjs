// Captures UX review screenshots of a Pages build across phone, tablet, and desktop devices.
// Usage: SITE_BASE=/new-generation-coding/ npm run build && npm run screenshots:ux [-- OUTPUT_DIR]
// Apple devices render in WebKit. Android captures load Roboto from Google Fonts because desktop hosts rarely have it.
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, webkit } from '@playwright/test';

const output = resolve(process.argv[2] ?? '.astro/ux-screenshots');
const base = `/${(process.env.SITE_BASE ?? '/new-generation-coding/').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');
const port = 4395;
const origin = `http://127.0.0.1:${port}`;

const apple = 'AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0';
const devices = [
  { id: 'iphone-17-pro', label: 'iPhone 17 Pro', engine: webkit, width: 402, height: 874, scale: 3, touch: true,
    userAgent: `Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) ${apple} Mobile/15E148 Safari/604.1` },
  { id: 'iphone-se', label: 'iPhone SE', engine: webkit, width: 375, height: 667, scale: 2, touch: true,
    userAgent: `Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) ${apple} Mobile/15E148 Safari/604.1` },
  { id: 'ipad-pro-13', label: 'iPad Pro 13-inch', engine: webkit, width: 1032, height: 1376, scale: 2, touch: true,
    userAgent: `Mozilla/5.0 (iPad; CPU OS 26_0 like Mac OS X) ${apple} Mobile/15E148 Safari/604.1` },
  { id: 'macbook-air-13', label: 'MacBook Air 13-inch', engine: webkit, width: 1470, height: 956, scale: 2, touch: false,
    userAgent: `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) ${apple} Safari/605.1.15` },
  { id: 'pixel-10', label: 'Pixel 10', engine: chromium, width: 412, height: 923, scale: 2.625, touch: true, roboto: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 16; Pixel 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Mobile Safari/537.36' },
  { id: 'galaxy-tab-s10', label: 'Galaxy Tab S10', engine: chromium, width: 800, height: 1280, scale: 2, touch: true, roboto: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 16; SM-X820) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36' },
  { id: 'windows-1920', label: 'Windows desktop', engine: chromium, width: 1920, height: 1080, scale: 1, touch: false,
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36' },
];
const locales = [['en', '', 'en-US'], ['tr', 'tr/', 'tr-TR'], ['fa', 'fa/', 'fa-IR']];
const pages = [['home', ''], ['lesson', 'learn/first-decision/'], ['settings', 'settings/']];

const server = spawn(process.execPath, ['tests/serve-dist.mjs'], {
  env: { ...process.env, TEST_BASE_PATH: base, TEST_PORT: String(port) }, stdio: 'inherit',
});
try {
  for (let attempt = 0; ; attempt++) {
    try {
      if ((await fetch(origin + base)).ok) break;
    } catch {
      // The server is still starting.
    }
    if (attempt > 50) throw new Error(`No build is served at ${origin}${base}. Build with SITE_BASE=${base} first.`);
    await new Promise((done) => setTimeout(done, 100));
  }

  rmSync(output, { recursive: true, force: true });
  const shots = [];
  for (const device of devices) {
    const browser = await device.engine.launch();
    mkdirSync(join(output, device.id), { recursive: true });
    for (const [language, prefix, locale] of locales) {
      const context = await browser.newContext({
        viewport: { width: device.width, height: device.height }, deviceScaleFactor: device.scale,
        isMobile: device.engine === chromium && device.touch, hasTouch: device.touch,
        userAgent: device.userAgent, locale, colorScheme: 'light', reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      for (const [name, path] of pages) {
        await page.goto(`${origin}${base}${prefix}${path}`, { waitUntil: 'networkidle' });
        if (device.roboto) {
          await page.addStyleTag({ url: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Roboto+Mono&display=block' });
        }
        await page.evaluate(() => document.fonts.ready);
        await page.locator('.course-splash').waitFor({ state: 'detached', timeout: 5000 }).catch(() => {});
        const file = `${device.id}/${language}-${name}.png`;
        await page.screenshot({ path: join(output, file) });
        shots.push({ device, language, name, file, platform: await page.locator('html').getAttribute('data-platform') });
      }
      await context.close();
    }
    await browser.close();
    console.log(`${device.label}: ${locales.length * pages.length} screenshots`);
  }

  const rows = devices.map((device) => `
    <section><h2>${device.label} <small>${device.width}×${device.height} @${device.scale}x · ${shots.find((shot) => shot.device === device)?.platform ?? 'default'} type scale</small></h2>
    <div class="grid">${shots.filter((shot) => shot.device === device).map((shot) => `
      <figure><a href="${shot.file}"><img src="${shot.file}" loading="lazy" alt="${device.label} ${shot.language} ${shot.name}"></a>
      <figcaption>${shot.language.toUpperCase()} · ${shot.name}</figcaption></figure>`).join('')}</div></section>`).join('');
  writeFileSync(join(output, 'index.html'), `<!doctype html><meta charset="utf-8"><title>UX screenshots</title>
<style>body{font:15px system-ui;margin:2rem;background:#f5f7f3}h2 small{font-weight:400;color:#555}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:1rem}
figure{margin:0}img{width:100%;border:1px solid #ccc;border-radius:8px;background:#fff}</style>
<h1>UX screenshots</h1>${rows}`);
  console.log(`Saved ${shots.length} screenshots to ${output}`);
} finally {
  server.kill();
}
