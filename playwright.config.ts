import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  /* Global timeout */
  timeout: 30_000, // 30s global timeout

  expect: {
    timeout: 5_000,
  },

  /* Retry failed tests */
  retries: 1,

  /* Parallel workers */
  workers: process.env.CI ? 2 : undefined,

  /* Reporter */
  reporter: [
    ['list'],
    ['html']
  ],

  /* Shared settings */
  use: {
    headless: true,
    ignoreHTTPSErrors: true,
    actionTimeout: 10_000,
    navigationTimeout: 15_000,

    /* Recording artifacts */
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',

    /* Base URL (default) */
    baseURL: 'https://practicetestautomation.com',
  },

  /* Browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ],
});
