import { defineConfig, devices } from '@playwright/test'

// Port 4280: the office PC's CI runner serves other projects' test builds on 4180 to 4190.
const PORT = 4280

/** Browser tests run against the production build, on a phone and on a desktop. */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: 2,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: `http://localhost:${PORT}`, trace: 'on-first-retry' },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'] } },
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
  ],
  webServer: {
    command: `pnpm build && pnpm preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    // Never reuse a server already on the port; it could be another build.
    reuseExistingServer: false,
    env: { VITE_FIXTURE: '1' },
    timeout: 120_000,
  },
})
