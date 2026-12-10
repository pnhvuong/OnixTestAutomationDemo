import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

const AVAILABLE_FOR_SALE_ROW = 1;
const PROCUREMENT_LEAD_TIME_ROW = 3;

const QUANTITY_WITH_UNIT = /^(\d[\d\s]*?)\s+(\D.*)$/;

export class ProductDetailsPanelComponent extends BaseComponent {
  public static readonly LOCATOR = '.product-detail-panel';

  private get productCodeValue(): Locator {
    return this.component
      .locator('#ProductDetailsPanel_GeneralGroup .row')
      .first()
      .locator('.col-value');
  }

  private getSalesAndInventoryValue(rowIndex: number): Locator {
    return this.component
      .locator('#ProductDetailsPanel_SalesAndInventoryGroup .row')
      .nth(rowIndex)
      .locator('.col-value');
  }

  public async waitUntilLoaded(): Promise<void> {
    await expect(this.productCodeValue).toBeVisible();
  }

  public async getProductCode(): Promise<string> {
    await expect(this.productCodeValue).toBeVisible();

    return (await this.productCodeValue.innerText()).trim();
  }

  public async getAvailableForSale(): Promise<{ amount: number; unit: string }> {
    return await this.readQuantityWithUnit(this.getSalesAndInventoryValue(AVAILABLE_FOR_SALE_ROW));
  }

  public async getProcurementLeadTimeDays(): Promise<number> {
    const { amount } = await this.readQuantityWithUnit(
      this.getSalesAndInventoryValue(PROCUREMENT_LEAD_TIME_ROW),
    );

    return amount;
  }

  private async readQuantityWithUnit(value: Locator): Promise<{ amount: number; unit: string }> {
    await expect(value).toBeVisible();

    const text = (await value.innerText()).trim();
    const match = QUANTITY_WITH_UNIT.exec(text);
    if (!match) {
      throw new Error(`Expected "<number> <unit>" in product details, got "${text}".`);
    }

    return { amount: Number(match[1].replace(/\s/g, '')), unit: match[2].trim() };
  }
}
