import { runtimeConfig } from '@framework/config/runtime.config';
import { ProductListComponent } from '@onix-shop/components/product-list.component';
import { ShopAccessGatePage } from '@onix-shop/pages/shop-access-gate.page';
import { ShopPage } from '@onix-shop/pages/shop.page';
import { Page } from '@playwright/test';

export async function openShop(page: Page): Promise<ShopPage> {
  const shopPage = new ShopPage(page);

  await shopPage.open();

  const accessGatePage = new ShopAccessGatePage(page);
  await accessGatePage.waitUntilGateOrContentLoaded(page.locator(ProductListComponent.LOCATOR));

  if (await accessGatePage.isDisplayed()) {
    await accessGatePage.accessApp(runtimeConfig.getOnixShopGatePassword());
  }

  await shopPage.verifyIsCurrentPage();
  await shopPage.waitUntilLoaded();

  return shopPage;
}
