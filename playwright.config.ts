import { defineConfig, devices } from '@playwright/test';

const remote = process.env.PLAYWRIGHT_BASE_URL;
export default defineConfig({
  testDir: './tests', fullyParallel: true,
  forbidOnly: !!process.env.CI, retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : 3,
  reporter: [['list'], ['html', { outputFolder: remote ? 'artifacts/production/playwright-report' : 'playwright-report', open: 'never' }], ['json', { outputFile: remote ? 'artifacts/production/playwright-results.json' : 'artifacts/local-playwright-results.json' }]],
  outputDir: remote ? 'artifacts/production/test-results' : 'test-results',
  use: { baseURL: remote || 'http://127.0.0.1:4173', trace: 'retain-on-failure', screenshot: 'only-on-failure', locale: 'en-US', reducedMotion: 'reduce' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile', use: { ...devices['iPhone 13'], defaultBrowserType: 'chromium' } },
  ],
  webServer: remote ? undefined : { command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort', url: 'http://127.0.0.1:4173', reuseExistingServer: !process.env.CI },
});
