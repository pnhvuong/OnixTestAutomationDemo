import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';
import { OrdersToolbarRightComponent } from './orders-toolbar-right.component';

export class OrdersToolbarComponent extends BaseComponent {
  public static readonly LOCATOR = '.order-toolbar';

  private readonly rightToolbar: OrdersToolbarRightComponent;

  constructor(component: Locator) {
    super(component);

    this.rightToolbar = new OrdersToolbarRightComponent(
      component.locator(OrdersToolbarRightComponent.LOCATOR),
    );
  }

  public async searchOrder(value: string): Promise<void> {
    await this.rightToolbar.searchOrder(value);
  }

  public async openFilterPanel(): Promise<void> {
    await this.rightToolbar.openFilerPanel();
  }
}
