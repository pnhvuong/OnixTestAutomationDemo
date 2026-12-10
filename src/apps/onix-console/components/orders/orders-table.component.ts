import { BaseConsoleTableComponent } from '@onix-console/components/common/base-console-table.component';
import { OrderListRow } from '@onix-console/models/order-list-row';
import { expect, Locator } from '@playwright/test';

const ORDER_TABLE_COLUMNS = {
  orderNumber: 0,
  orderStatus: 1,
  orderOrigin: 2,
  accountName: 3,
  billToAccount: 4,
  total: 5,
  currency: 6,
  createdDate: 7,
  poReference: 8,
  invoiceNumber: 9,
  arrMovement: 10,
} as const;

export class OrdersTableComponent extends BaseConsoleTableComponent {
  public static readonly LOCATOR = '.order-table-container';

  private get totalItemCount(): Locator {
    return this.component.locator('.table-footer span').first();
  }

  public async getOrderRowByNumber(orderNumber: string): Promise<OrderListRow> {
    const row = this.getOrderRow(orderNumber);

    await expect(row).toHaveCount(1, { timeout: 10_000 });

    return {
      orderNumber: await this.getCellText(row, ORDER_TABLE_COLUMNS.orderNumber),
      orderStatus: await this.getCellText(row, ORDER_TABLE_COLUMNS.orderStatus),
      orderOrigin: await this.getCellText(row, ORDER_TABLE_COLUMNS.orderOrigin),
      accountName: await this.getCellText(row, ORDER_TABLE_COLUMNS.accountName),
      billToAccount: await this.getCellText(row, ORDER_TABLE_COLUMNS.billToAccount),
      total: await this.getCellText(row, ORDER_TABLE_COLUMNS.total),
      currency: await this.getCellText(row, ORDER_TABLE_COLUMNS.currency),
      createdDate: await this.getCellText(row, ORDER_TABLE_COLUMNS.createdDate),
      poReference: await this.getCellText(row, ORDER_TABLE_COLUMNS.poReference),
      invoiceNumber: await this.getCellText(row, ORDER_TABLE_COLUMNS.invoiceNumber),
      arrMovement: await this.getCellText(row, ORDER_TABLE_COLUMNS.arrMovement),
    };
  }

  public async getTotalItemCountText(): Promise<string> {
    return (await this.totalItemCount.textContent())?.trim() ?? '';
  }

  public async openOrder(orderNumber: string): Promise<void> {
    const row = this.getOrderRow(orderNumber);

    await expect(row).toBeVisible();
    await row.click();
  }

  private getOrderRow(orderNumber: string): Locator {
    return this.component.locator(
      `.fui-TableBody [role="row"]:has(.table-cell-${ORDER_TABLE_COLUMNS.orderNumber} a:text-is(${JSON.stringify(orderNumber)}))`,
    );
  }
}
