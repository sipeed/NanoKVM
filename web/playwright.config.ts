import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:49333';

export default defineConfig({
  fullyParallel: true,
  workers: 2,
  testDir: './tests',
  outputDir: 'node_modules/.cache/playwright/results',
  use: { baseURL, locale: 'en-US', channel: process.env.PW_CHANNEL },
  webServer: {
    command: process.env.PW_PREVIEW
      ? 'pnpm exec vite preview --host 127.0.0.1 --port 49333 --strictPort'
      : 'pnpm exec vite --mode test --host 127.0.0.1 --port 49333 --strictPort',
    env: { VITE_SERVER_IP: '127.0.0.1', VITE_SERVER_PORT: '49333' },
    url: baseURL
  }
});
