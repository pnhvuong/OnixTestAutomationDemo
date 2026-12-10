import { ProductDetailsPanelComponent } from '@onix-shop/components/product-details-panel.component';
import { ProductListComponent } from '@onix-shop/components/product-list.component';
import { AppRoutes } from '@onix-shop/constants/app-routes';
import { Page } from '@playwright/test';
import { BaseOnixShopPage } from './base-onix-shop.page';

export class ShopPage extends BaseOnixShopPage {
  protected override readonly path = AppRoutes.SHOP;

  public readonly productList: ProductListComponent;
  private readonly productDetailsPanel: ProductDetailsPanelComponent;

  constructor(page: Page) {
    super(page);

    this.productList = new ProductListComponent(page.locator(ProductListComponent.LOCATOR));

    this.productDetailsPanel = new ProductDetailsPanelComponent(
      page.locator(ProductDetailsPanelComponent.LOCATOR),
    );
  }

  public async open(): Promise<void> {
    await this.navigateTo();
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.navigation.waitUntilLoaded();
    await this.productList.waitUntilLoaded();
  }

  public async openProductDetails(productCode: string): Promise<void> {
    await this.navigateTo(`${AppRoutes.SHOP}/${encodeURIComponent(productCode)}`);

    await this.productDetailsPanel.waitUntilDisplayed();
  }

  public async getProductNumber(): Promise<string> {
    return this.productDetailsPanel.getProductNumber();
  }

  public async getProductQuantity(): Promise<string> {
    return this.productDetailsPanel.getQuantity();
  }

  public async getAvailabilityText(): Promise<string> {
    return this.productDetailsPanel.getAvailabilityText();
  }

  public async setProductQuantity(quantity: number): Promise<void> {
    await this.productDetailsPanel.setQuantity(quantity);
    await this.loadingOverlay.waitUntilDisplayed();
  }

  public async getVersion(): Promise<string> {
    return await this.footer.getVersion();
  }
}
