import { Application } from '@framework/config/application.enum';
import { runtimeConfig } from '@framework/config/runtime.config';
import { Page } from '@playwright/test';
import { test as authTest } from './authentication.fixture';

type OnixConsoleFixtures = {
  readonlyConsolePage: Page;
};

export const test = authTest.extend<OnixConsoleFixtures>({
  readonlyConsolePage: async ({ browser, readonlyConsoleAuthState }, use) => {
    const context = await browser.newContext({
      baseURL: runtimeConfig.getApplicationBaseUrl(Application.ONIX_CONSOLE),
      storageState: readonlyConsoleAuthState,
    });

    try {
      const page = await context.newPage();

      await use(page);
    } finally {
      await context.close();
    }
  },
});

export { expect } from '@playwright/test';
