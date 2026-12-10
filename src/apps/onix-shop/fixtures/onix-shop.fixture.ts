import { Application } from '@framework/config/application.enum';
import { runtimeConfig } from '@framework/config/runtime.config';
import { openShop } from '@onix-shop/helpers/shop-navigation';
import { ShopPage } from '@onix-shop/pages/shop.page';
import { Browser } from '@playwright/test';
import { test as base } from './authentication.fixture';

type OnixShopFixtures = {
  guestShopPage: ShopPage;
  adminShopPage: ShopPage;
  userShopPage: ShopPage;
};

export const test = base.extend<OnixShopFixtures>({
  baseURL: async ({}, use) => {
    await use(runtimeConfig.getApplicationBaseUrl(Application.ONIX_SHOP));
  },

  guestShopPage: async ({ page }, use) => {
    const shopPage = await openShop(page);

    await use(shopPage);
  },

  adminShopPage: async ({ browser, adminShopAuthState }, use) => {
    await useAuthenticatedShopPage(browser, adminShopAuthState, use);
  },

  userShopPage: async ({ browser, userShopAuthState }, use) => {
    await useAuthenticatedShopPage(browser, userShopAuthState, use);
  },
});

async function useAuthenticatedShopPage(
  browser: Browser,
  storageState: string,
  use: (shopPage: ShopPage) => Promise<void>,
): Promise<void> {
  const context = await browser.newContext({
    baseURL: runtimeConfig.getApplicationBaseUrl(Application.ONIX_SHOP),
    storageState,
  });

  try {
    const page = await context.newPage();
    const shopPage = await openShop(page);

    await use(shopPage);
  } finally {
    await context.close();
  }
}

export { expect } from '@playwright/test';
