import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';
import { ProductsToolbarRightComponent } from './products-toolbar-right.component';

export class ProductsToolbarComponent extends BaseComponent {
  public static readonly LOCATOR = '.product-toolbar';

  private readonly rightToolbar: ProductsToolbarRightComponent;

  constructor(component: Locator) {
    super(component);

    this.rightToolbar = new ProductsToolbarRightComponent(
      component.locator(ProductsToolbarRightComponent.LOCATOR),
    );
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.rightToolbar.waitUntilLoaded();
  }

  public async searchProduct(value: string): Promise<void> {
    await this.rightToolbar.searchProduct(value);
  }
}
