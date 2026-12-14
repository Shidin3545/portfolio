import { defineConfig } from '@playwright/test'
const port = Number(process.env.PORTFOLIO_TEST_PORT || 3417)
const baseURL = 'http://127.0.0.1:' + port
export default defineConfig({
  testDir: './tests/browser',
  timeout: 90000,
  workers: 1,
  retries: 0,
  use: { baseURL, trace: 'off', actionTimeout: 12000 },
  webServer: {
    command:
      'node node_modules/next/dist/bin/next start -H 127.0.0.1 -p ' + port,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 60000,
    env: {
      NEXT_TELEMETRY_DISABLED: '1',
      SMTP_HOST: '',
      NEXT_PUBLIC_SITE_URL: '',
      OPENAI_API_KEY: '',
    },
  },
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        launchOptions: { executablePath: process.env.CHROME_BIN || undefined },
      },
    },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
})
