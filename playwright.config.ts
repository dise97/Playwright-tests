import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  timeout: process.env.CI ? 60_000 : 30_000,

  expect: {
    timeout: process.env.CI ? 10_000 : 5_000,
  },

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['list'],
    ['html'],
  ],

  use: {
    headless: process.env.CI ? true : false,
    ignoreHTTPSErrors: true,
    actionTimeout: process.env.CI ? 20_000 : 10_000,
    navigationTimeout: process.env.CI ? 45_000 : 15_000,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',

    baseURL: 'https://practicetestautomation.com',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
