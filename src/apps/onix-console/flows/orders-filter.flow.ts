import { BaseFlow } from '@framework/core/base.flow';
import { ORDERS_FILTER_CRITERIA } from '@onix-console/constants/orders/orders-filter-criteria';
import { OrdersPage } from '@onix-console/pages/orders.page';
import { Page, test } from '@playwright/test';

export class OrderFilterFlow extends BaseFlow {
  private readonly ordersPage: OrdersPage;

  constructor(page: Page) {
    super(page);

    this.ordersPage = new OrdersPage(page);
  }

  public async filterByOrderNumber(orderNumber: string): Promise<void> {
    await test.step(`Filter by Order number ${orderNumber}`, async () => {
      await this.ordersPage.toolbar.openFilterPanel();

      const filterPanel = this.ordersPage.filterPanel;
      await filterPanel.waitUntilLoaded();

      await filterPanel.fillTextCriterion(ORDERS_FILTER_CRITERIA.ORDER_NUMBER, orderNumber);
      await filterPanel.applyFilter();

      await this.ordersPage.waitForLoadingToFinish();
    });
  }
}
