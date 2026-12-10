import { resolve } from 'node:path';

import { Application } from '@framework/config/application.enum';
import { AUTOMATION_ROOT } from '@framework/config/automation-root';
import { browserConfigs } from '@framework/config/browser.config';
import { Environment } from '@framework/config/environment/environment.enum';
import { createReporters } from '@framework/config/playwright/shared-reporter.config';
import { runtimeConfig } from '@framework/config/runtime.config';
import { TestBrowser } from '@framework/config/test-browser.enum';
import { defineConfig } from '@playwright/test';

const isCI = Boolean(process.env.CI);

const applications = [
  {
    name: Application.ONIX_WORK,
    uiTestMatch: '**/onix-work/ui/**/*.spec.ts',
  },

  {
    name: Application.ONIX_ADMIN,
    uiTestMatch: '**/onix-admin/**/*.spec.ts',
  },

  {
    name: Application.ONIX_SHOP,
    uiTestMatch: '**/onix-shop/**/*.spec.ts',
    fullyParallel: true,
  },

  {
    name: Application.ONIX_CONSOLE,
    uiTestMatch: '**/onix-console/**/*.spec.ts',
  },
];

const browsers = Object.values(TestBrowser).map((name) => ({
  name,
  use: browserConfigs[name],
}));

export default defineConfig({
  testDir: './tests',
  testIgnore: '**/api/**',
  grepInvert: runtimeConfig.environment === Environment.PRODUCTION ? undefined : /@production/,

  outputDir: resolve(AUTOMATION_ROOT, 'test-results/ui'),

  fullyParallel: false,
  workers: isCI ? Number(process.env.WORKERS || 3) : undefined,
  retries: isCI ? 1 : 0,
  forbidOnly: isCI,

  timeout: 120_000,
  expect: {
    timeout: 10_000,
  },

  use: {
    actionTimeout: 15_000,
    navigationTimeout: 30_000,

    headless: isCI,

    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',

    video: {
      mode: 'retain-on-failure',
      size: { width: 1280, height: 720 },
    },
  },

  reporter: createReporters('ui'),

  projects: applications.flatMap((app) =>
    browsers.map((browser) => ({
      name: `${app.name}-${browser.name}`,
      testMatch: app.uiTestMatch,
      fullyParallel: app.fullyParallel,
      use: {
        ...browser.use,
        baseURL: runtimeConfig.getApplicationBaseUrl(app.name),
      },
    })),
  ),
});
