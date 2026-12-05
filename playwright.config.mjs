import { defineConfig } from '@playwright/test';

const port = '4389';
const origin = `http://127.0.0.1:${port}`;
const siteBase = process.env.SITE_BASE || '/new-generation-coding/';
const basePath = `/${siteBase.replace(/^\/+|\/+$/g, '')}`.replace(/\/$/, '') + '/';

export default defineConfig({
  testDir: './tests',
  testIgnore: 'native.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: origin + basePath,
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE },
  },
  webServer: {
    command: 'node tests/serve-dist.mjs',
    url: origin + basePath,
    env: { TEST_BASE_PATH: basePath, TEST_PORT: port },
    timeout: 45_000,
  },
});
