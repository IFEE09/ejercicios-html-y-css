import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'pruebas',
  testMatch: '*.spec.js',
  fullyParallel: true,
  use: { baseURL: 'http://localhost:8091/', locale: 'es-MX' },
  webServer: {
    command: 'python3 pruebas/servidor.py 8091',
    url: 'http://localhost:8091',
    reuseExistingServer: true,
  },
  projects: [
    { name: 'escritorio', use: devices['Desktop Chrome'] },
    { name: 'celular', use: devices['Pixel 7'] },
  ],
});
