import { BaseFlow } from '@framework/core/base.flow';
import { OrderListRow } from '@onix-console/models/order-list-row';
import { OrdersPage } from '@onix-console/pages/orders.page';
import { Page, test } from '@playwright/test';
import { OrderFilterFlow } from './orders-filter.flow';

export class OrderListFlow extends BaseFlow {
  private readonly ordersPage: OrdersPage;
  private readonly filterFlow: OrderFilterFlow;

  constructor(page: Page) {
    super(page);

    this.ordersPage = new OrdersPage(page);

    this.filterFlow = new OrderFilterFlow(page);
  }

  public async findOrder(orderNumber: string): Promise<OrderListRow> {
    return await test.step(`Find order: ${orderNumber}`, async () => {
      await this.ordersPage.open();
      await this.filterFlow.filterByOrderNumber(orderNumber);

      return this.ordersPage.table.getOrderRowByNumber(orderNumber);
    });
  }

  public async getTotalItemCount(): Promise<string> {
    return await test.step('Get total item count', async () => {
      return this.ordersPage.table.getTotalItemCountText();
    });
  }
}
