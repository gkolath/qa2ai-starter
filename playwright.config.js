import { defineConfig, devices } from '@playwright/test';

const url = `http://localhost:${process.env.PORT || 4173}`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  use: {
    baseURL: url,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  // Starts the practice shop before the tests, and stops it afterwards.
  webServer: {
    command: 'node server.js',
    url,
    reuseExistingServer: !process.env.CI,
  },
});
