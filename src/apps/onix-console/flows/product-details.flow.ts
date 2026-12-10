import { BaseFlow } from '@framework/core/base.flow';
import { ProductDetails } from '@onix-console/models/product-details';
import { ProductsPage } from '@onix-console/pages/products.page';
import { Page, test } from '@playwright/test';

export class ProductDetailsFlow extends BaseFlow {
  private readonly productsPage: ProductsPage;

  constructor(page: Page) {
    super(page);

    this.productsPage = new ProductsPage(page);
  }

  public async getFirstProductDetailsWithAvailableStock(): Promise<ProductDetails> {
    return await test.step('Get the first product with "Available for sale" from 1 to 999', async () => {
      await this.productsPage.open();
      await this.productsPage.openFirstProductDetailsWithAvailableStock();

      const detailsPanel = this.productsPage.detailsPanel;
      const [code, availableForSale, procurementLeadTimeDays] = await Promise.all([
        detailsPanel.getProductCode(),
        detailsPanel.getAvailableForSale(),
        detailsPanel.getProcurementLeadTimeDays(),
      ]);

      return {
        productCode: code,
        availableForSale: availableForSale.amount,
        saleUnit: availableForSale.unit,
        procurementLeadTimeDays,
      };
    });
  }
}
