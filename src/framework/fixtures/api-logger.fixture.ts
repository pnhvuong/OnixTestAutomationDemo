import { test as base } from '@playwright/test';
import { ApiLogger } from '../api/api-logger';

export type ApiLoggerFixture = {
  apiLogger: ApiLogger;
};

export const test = base.extend<ApiLoggerFixture>({
  apiLogger: [
    async ({}, use, testInfo) => {
      const logger = new ApiLogger();

      await use(logger);

      if (testInfo.status === testInfo.expectedStatus) {
        return;
      }

      const logs = logger.getRecentLogs();

      if (!logs) {
        return;
      }

      await testInfo.attach('api-activity', {
        body: logs,
        contentType: 'text/plain',
      });
    },
    { auto: true },
  ],
});
