import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4322',
    trace: 'retain-on-failure',
  },
  webServer: {
    // Port dédié : ne pas réutiliser le serveur de dev (dev toolbar ≠ build de prod).
    // astro preview se daemonise en arrière-plan ; le tail garde un process vivant
    // pour satisfaire le contrat webServer de Playwright.
    command: 'sh -c "pnpm preview --port 4322; tail -f /dev/null"',
    url: 'http://localhost:4322',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
