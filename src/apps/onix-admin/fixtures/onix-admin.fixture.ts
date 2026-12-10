import { Application } from '@framework/config/application.enum';
import { runtimeConfig } from '@framework/config/runtime.config';
import { test as base } from '@onix-admin/fixtures/authentication.fixture';
import { OnixAdminPostLoginHandler } from '@onix-admin/flows/authentication/onix-admin-post-login.handler';

import { Page } from '@playwright/test';

type OnixAdminWorkerFixtures = {
  sharedAdminPage: Page;
};

export const test = base.extend<{}, OnixAdminWorkerFixtures>({
  sharedAdminPage: [
    async ({ browser, adminStorageState }, use) => {
      const context = await browser.newContext({
        baseURL: runtimeConfig.getApplicationBaseUrl(Application.ONIX_ADMIN),
        storageState: adminStorageState,
      });

      try {
        const page = await context.newPage();

        await page.goto('/', { waitUntil: 'domcontentloaded' });
        await new OnixAdminPostLoginHandler(page).handle();

        await use(page);
      } finally {
        await context.close();
      }
    },
    { scope: 'worker' },
  ],
});
