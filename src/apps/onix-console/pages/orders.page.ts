import { OrdersFilterPanelComponent } from '@onix-console/components/orders/orders-filter-panel.component';
import { OrdersTableComponent } from '@onix-console/components/orders/orders-table.component';
import { OrdersToolbarComponent } from '@onix-console/components/orders/toolbar/orders-toolbar.component';
import { AppRoutes } from '@onix-console/constants/app-routes';
import { Page } from '@playwright/test';
import { AuthorizedPage } from './base/authorized.page';

export class OrdersPage extends AuthorizedPage {
  protected override readonly path = AppRoutes.ORDERS;

  public readonly toolbar: OrdersToolbarComponent;
  public readonly filterPanel: OrdersFilterPanelComponent;
  public readonly table: OrdersTableComponent;

  constructor(page: Page) {
    super(page);

    this.toolbar = new OrdersToolbarComponent(page.locator(OrdersToolbarComponent.LOCATOR));

    this.filterPanel = new OrdersFilterPanelComponent(
      page.locator(OrdersFilterPanelComponent.LOCATOR),
    );

    this.table = new OrdersTableComponent(page.locator(OrdersTableComponent.LOCATOR));
  }

  public async open(): Promise<void> {
    await this.navigateTo(this.path);

    await this.waitUntilLoaded();
  }

  public async openOrderDetails(orderNumber: string): Promise<void> {
    await this.table.openOrder(orderNumber);
  }

  private async waitUntilLoaded(): Promise<void> {
    await this.filterPanel.waitUntilLoaded();
    await this.table.waitUntilLoaded();

    await this.waitForLoadingToFinish();
  }
}
