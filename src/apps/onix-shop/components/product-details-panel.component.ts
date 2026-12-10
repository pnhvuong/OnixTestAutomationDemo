import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class ProductDetailsPanelComponent extends BaseComponent {
  public static readonly LOCATOR = '.product-detail-panel';

  private get productNo(): Locator {
    return this.component.locator(
      '.product-detail-panel__product-no > span:not(.product-detail-panel__product-no-label)',
    );
  }

  private get availability(): Locator {
    return this.component.getByRole('status');
  }

  private get quantityControl(): Locator {
    return this.component.locator('.quantity-control-common');
  }

  private get quantityInput(): Locator {
    return this.quantityControl.getByRole('textbox');
  }

  public async getProductNumber(): Promise<string> {
    await expect(this.productNo).toBeVisible();

    return (await this.productNo.innerText()).trim();
  }

  public async getQuantity(): Promise<string> {
    return await this.quantityInput.inputValue();
  }

  public async setQuantity(quantity: number): Promise<void> {
    await this.quantityInput.fill(String(quantity));
    await this.quantityInput.blur();
  }

  public async getAvailabilityText(): Promise<string> {
    await expect(this.availability).toBeVisible();

    return (await this.availability.innerText()).trim();
  }
}
