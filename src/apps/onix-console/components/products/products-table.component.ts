import { BaseConsoleTableComponent } from '@onix-console/components/common/base-console-table.component';
import { expect, Locator } from '@playwright/test';

const POSITIVE_STOCK_BELOW_1000 = /^[1-9]\d{0,2}$/;
const NO_ELIGIBLE_PRODUCT_MESSAGE =
  'No product has Available for sale greater than 0 and below 1000.';

const PRODUCT_TABLE_COLUMNS = {
  productCode: 'Product code',
  availableForSale: 'Available for sale',
} as const;

export class ProductsTableComponent extends BaseConsoleTableComponent {
  public static readonly LOCATOR = '.product-table-container';

  private get scrollList(): Locator {
    return this.component.locator('.list-container');
  }

  public async openFirstProductWithAvailableStock(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.rows.first(), NO_ELIGIBLE_PRODUCT_MESSAGE).toBeVisible();

    const productCodeColumn = await this.getColumnIndex(PRODUCT_TABLE_COLUMNS.productCode);
    const stockColumn = await this.getColumnIndex(PRODUCT_TABLE_COLUMNS.availableForSale);

    while (true) {
      const rowCount = await this.rows.count();
      for (let index = 0; index < rowCount; index++) {
        const row = this.rows.nth(index);
        const stock = await this.getCellText(row, stockColumn);
        if (POSITIVE_STOCK_BELOW_1000.test(stock)) {
          await this.getCell(row, productCodeColumn).locator('a').click();
          return;
        }
      }

      if (!(await this.scrollToNextRows(productCodeColumn))) {
        throw new Error(NO_ELIGIBLE_PRODUCT_MESSAGE);
      }
    }
  }

  public async openProduct(productCode: string): Promise<void> {
    const column = await this.getColumnIndex(PRODUCT_TABLE_COLUMNS.productCode);
    const productLink = this.getCell(this.rows, column)
      .locator('a')
      .getByText(productCode, { exact: true });

    await expect(productLink).toHaveCount(1);
    await productLink.click();
  }

  private async getColumnIndex(
    column: (typeof PRODUCT_TABLE_COLUMNS)[keyof typeof PRODUCT_TABLE_COLUMNS],
  ): Promise<number> {
    const headers = this.component.locator('[role="columnheader"].table-header-cell');
    await expect(
      headers.locator(`[aria-label=${JSON.stringify(column)}]`),
      `The Products table must have exactly one "${column}" column.`,
    ).toHaveCount(1);

    return await headers.evaluateAll(
      (elements, label) =>
        elements.findIndex(
          (element) => element.querySelector(`[aria-label=${JSON.stringify(label)}]`) !== null,
        ),
      column,
    );
  }

  private async getScrollState(productCodeColumn: number) {
    return await this.component.evaluate((element, column) => {
      const list = element.querySelector('.list-container');
      const total = element.querySelector('.table-footer span');
      if (!(list instanceof HTMLElement) || !total) {
        throw new Error('Expected the Products scroll container and pagination footer.');
      }
      return {
        height: list.scrollHeight,
        atEnd: list.scrollTop + list.clientHeight >= list.scrollHeight - 1,
        hasMorePages: total.textContent?.includes('+') === true,
        productCodes: Array.from(
          list.querySelectorAll(`[role="cell"].table-cell-${column}`),
          (cell) => cell.textContent,
        ).join('\n'),
      };
    }, productCodeColumn);
  }

  private async scrollToNextRows(productCodeColumn: number): Promise<boolean> {
    const before = await this.getScrollState(productCodeColumn);
    if (before.atEnd && !before.hasMorePages) {
      return false;
    }

    await this.scrollList.evaluate((element) => {
      element.scrollTop += element.clientHeight;
    });
    await expect
      .poll(
        async () => {
          const after = await this.getScrollState(productCodeColumn);
          return (
            (after.productCodes !== '' && after.productCodes !== before.productCodes) ||
            after.height !== before.height ||
            after.hasMorePages !== before.hasMorePages
          );
        },
        { message: 'Waiting for the Products list to render more rows or finish loading.' },
      )
      .toBe(true);

    return true;
  }
}
