import { resolve } from 'node:path';

import { AUTOMATION_ROOT } from '@framework/config/automation-root';
import { createReporters } from '@framework/config/playwright/shared-reporter.config';
import { defineConfig } from '@playwright/test';

const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: './tests',
  testMatch: '**/api/**/*.spec.ts',

  outputDir: resolve(AUTOMATION_ROOT, 'test-results/api'),

  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },

  fullyParallel: true,

  workers: isCI ? 3 : undefined,

  retries: isCI ? 1 : 0,

  forbidOnly: isCI,

  use: {
    actionTimeout: 15_000,

    trace: 'off',

    extraHTTPHeaders: {
      Accept: 'application/json',
    },
  },

  reporter: createReporters('api'),

  projects: [
    {
      name: 'api-testing',
    },
  ],
});
