import os from 'node:os';
import { resolve } from 'node:path';

import type { ReporterDescription } from '@playwright/test';

import { AUTOMATION_ROOT } from '@framework/config/automation-root';
import { runtimeConfig } from '@framework/config/runtime.config';

import { reporterLinks } from './reporter-links';

type ReportType = 'ui' | 'api';

export function createReporters(reportType: ReportType): ReporterDescription[] {
  return [
    ['list'],
    [
      'html',
      {
        open: 'never',
        outputFolder: resolve(AUTOMATION_ROOT, `playwright-report/${reportType}`),
      },
    ],
    [
      'allure-playwright',
      {
        resultsDir: resolve(AUTOMATION_ROOT, `allure-results/${reportType}`),
        detail: false,
        environmentInfo: {
          Environment: runtimeConfig.environment,
          OS: `${os.type()} ${os.release()}`,
          'Node.js': process.version,
        },
        links: reporterLinks,
      },
    ],
  ];
}
