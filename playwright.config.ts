import { defineConfig, devices } from '@playwright/test';
const baseURL = 'http://127.0.0.1:43872';
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  workers: 2,
  forbidOnly: true,
  use: { baseURL, trace: 'retain-on-failure' },
  webServer: {
    command: 'node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 43872',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 60000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 13'] } },
  ],
});
