import { defineConfig } from '@playwright/test';

/** Runs against the static export in out/. Build first: npm run build:static */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  timeout: 120_000,
  expect: { timeout: 8_000 },
  reporter: 'list',
  use: { actionTimeout: 10_000, baseURL: 'http://127.0.0.1:3918', locale: 'en-US' },
  webServer: { command: 'node tests/e2e/server.mjs', url: 'http://127.0.0.1:3918', reuseExistingServer: false },
});
