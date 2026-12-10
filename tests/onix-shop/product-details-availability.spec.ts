import { TestEvidence } from '@framework/reporting/test-evidence';
import { test as consoleTest } from '@onix-console/fixtures/onix-console.fixture';
import { ProductDetailsFlow } from '@onix-console/flows/product-details.flow';
import { test as shopTest } from '@onix-shop/fixtures/onix-shop.fixture';
import { expect, mergeTests } from '@playwright/test';

const test = mergeTests(shopTest, consoleTest);

test(
  'should show product no. and availability on product details',
  {
    tag: ['@p2', '@os', '@smoke'],
  },
  async ({ readonlyConsolePage, adminShopPage }, testInfo) => {
    const product = await new ProductDetailsFlow(
      readonlyConsolePage,
    ).getFirstProductDetailsWithAvailableStock();
    await readonlyConsolePage.close();

    await test.step('Verify the product data on Onix Console can be used in Onix Shop', async () => {
      expect(product.productCode).not.toBe('');
      expect(product.availableForSale).toBeGreaterThan(0);
      expect(product.availableForSale).toBeLessThan(1000);
    });

    await test.step('Open product details in Onix Shop', async () => {
      await adminShopPage.openProductDetails(product.productCode);
    });

    await test.step('Verify Product no. matches the Product code', async () => {
      expect(await adminShopPage.getProductNumber()).toBe(product.productCode);
    });

    await test.step('Verify initial quantity is 1', async () => {
      expect(await adminShopPage.getProductQuantity()).toBe('1');
    });

    await test.step('Verify the in-stock message at quantity 1', async () => {
      await expect
        .poll(async () => (await adminShopPage.getAvailabilityText()).toLowerCase())
        .toBe(`In stock: ${product.availableForSale} ${product.saleUnit}`.toLowerCase());
    });

    const quantityAboveStock = product.availableForSale + 1;
    await test.step('Set quantity above available stock', async () => {
      await adminShopPage.setProductQuantity(quantityAboveStock);
    });

    await test.step('Verify delivery lead time when quantity exceeds stock', async () => {
      await expect
        .poll(async () => (await adminShopPage.getAvailabilityText()).toLowerCase())
        .toBe(
          `Ready for delivery within ${product.procurementLeadTimeDays} business days`.toLowerCase(),
        );
    });

    await TestEvidence.capturePage(adminShopPage.page, testInfo, 'product-details-availability');
  },
);
