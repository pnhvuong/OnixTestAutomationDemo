import { BaseToolbarRightComponent } from '@onix-console/components/common/base-toolbar-right.component';

export class OrdersToolbarRightComponent extends BaseToolbarRightComponent {
  public static readonly LOCATOR = '.right';

  public async searchOrder(value: string): Promise<void> {
    await this.searchBox.search(value);
  }
}
