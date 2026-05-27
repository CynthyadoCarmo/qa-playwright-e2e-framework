import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // 🔥 MAIS ESTÁVEL PARA INICIAR
  fullyParallel: false,

  // ⏱️ tempo geral dos testes
  timeout: 120000,

  // 📸 screenshots
  outputDir: 'screenshots/',

  expect: {
    timeout: 10000,
  },

  // ⚡ controle de paralelismo (IMPORTANTE)
  workers: 2,

  reporter: 'html',

  use: {
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    headless: true,

    // 🔥 deixa mais estável em sites demo
    actionTimeout: 15000,
    navigationTimeout: 90000,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});