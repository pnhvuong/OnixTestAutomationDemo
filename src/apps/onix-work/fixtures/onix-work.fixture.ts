import { Application } from '@framework/config/application.enum';
import { runtimeConfig } from '@framework/config/runtime.config';
import { OnixWorkSessionSynchronizer } from '@onix-work/browser/onix-work-session-synchronizer';
import { UiInterruptionHandler } from '@onix-work/browser/ui-interruption-handler';
import { test as base } from '@onix-work/fixtures/authentication.fixture';
import { Browser, BrowserContext, Page } from '@playwright/test';

type OnixWorkFixtures = {
  adminContext: BrowserContext;
  userContext: BrowserContext;

  adminPage: Page;
  userPage: Page;
  unauthenticatedUserPage: Page;
};

type OnixWorkWorkerFixtures = {
  sharedAdminPage: Page;
};

export const test = base.extend<OnixWorkFixtures, OnixWorkWorkerFixtures>({
  adminContext: async ({ browser, adminStorageState }, use) => {
    const context = await createContext(browser, adminStorageState);

    try {
      await use(context);
    } finally {
      await context.close();
    }
  },

  userContext: async ({ browser, userStorageState }, use) => {
    const context = await createContext(browser, userStorageState);

    try {
      await use(context);
    } finally {
      await context.close();
    }
  },

  adminPage: async ({ adminContext }, use) => {
    const page = await createAuthenticatedPage(adminContext);

    try {
      await use(page);
    } finally {
      await page.close();
    }
  },

  userPage: async ({ userContext }, use) => {
    const page = await createAuthenticatedPage(userContext);

    try {
      await use(page);
    } finally {
      await page.close();
    }
  },

  unauthenticatedUserPage: async ({ browser }, use) => {
    const context = await createContext(browser);

    try {
      const page = await createPage(context);
      await use(page);
    } finally {
      await context.close();
    }
  },

  sharedAdminPage: [
    async ({ browser, adminStorageState }, use) => {
      const context = await createContext(browser, adminStorageState);

      try {
        const page = await createAuthenticatedPage(context);
        await use(page);
      } finally {
        await context.close();
      }
    },
    { scope: 'worker' },
  ],
});

async function createContext(browser: Browser, storageState?: string): Promise<BrowserContext> {
  return await browser.newContext({
    baseURL: runtimeConfig.getApplicationBaseUrl(Application.ONIX_WORK),
    storageState,
  });
}

async function createAuthenticatedPage(context: BrowserContext): Promise<Page> {
  const page = await createPage(context);

  const sessionSynchronizer = new OnixWorkSessionSynchronizer(page);
  await sessionSynchronizer.synchronize();

  return page;
}

async function createPage(context: BrowserContext): Promise<Page> {
  const page = await context.newPage();

  await UiInterruptionHandler.register(page);
  return page;
}
