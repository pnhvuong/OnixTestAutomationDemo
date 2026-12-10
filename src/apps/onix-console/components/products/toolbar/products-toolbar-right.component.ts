import { BaseToolbarRightComponent } from '@onix-console/components/common/base-toolbar-right.component';

export class ProductsToolbarRightComponent extends BaseToolbarRightComponent {
  public static readonly LOCATOR = '.right';

  public async searchProduct(value: string): Promise<void> {
    await this.searchBox.search(value);
  }
}
