import { ProductDetailsPanelComponent } from '@onix-console/components/products/product-details-panel.component';
import { ProductsTableComponent } from '@onix-console/components/products/products-table.component';
import { ProductsToolbarComponent } from '@onix-console/components/products/toolbar/products-toolbar.component';
import { AppRoutes } from '@onix-console/constants/app-routes';
import { Page } from '@playwright/test';
import { AuthorizedPage } from './base/authorized.page';

export class ProductsPage extends AuthorizedPage {
  protected override readonly path = AppRoutes.PRODUCTS;

  public readonly toolbar: ProductsToolbarComponent;
  public readonly table: ProductsTableComponent;
  public readonly detailsPanel: ProductDetailsPanelComponent;

  constructor(page: Page) {
    super(page);

    this.toolbar = new ProductsToolbarComponent(page.locator(ProductsToolbarComponent.LOCATOR));

    this.table = new ProductsTableComponent(page.locator(ProductsTableComponent.LOCATOR));

    this.detailsPanel = new ProductDetailsPanelComponent(
      page.locator(ProductDetailsPanelComponent.LOCATOR),
    );
  }

  public async open(): Promise<void> {
    await this.navigateTo(this.path);

    await this.toolbar.waitUntilLoaded();
    await this.waitForLoadingToFinish();
  }

  public async openFirstProductDetailsWithAvailableStock(): Promise<void> {
    await this.table.openFirstProductWithAvailableStock();
    await this.detailsPanel.waitUntilLoaded();
  }
}
