import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: 'native.spec.ts',
  use: { baseURL: 'http://127.0.0.1:4391' },
  webServer: {
    command: 'python3 -m http.server 4391 --bind 127.0.0.1 --directory dist-native',
    url: 'http://127.0.0.1:4391/',
  },
});
