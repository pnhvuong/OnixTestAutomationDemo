import { BaseComponent } from '@framework/ui/components/base.component';
import { TextMatcher } from '@framework/utils/text-matcher.util';
import { Locator } from '@playwright/test';

export class EquipmentSplitListComponent extends BaseComponent {
  public static readonly LOCATOR = '.equipment-splitmode-list';

  private get items(): Locator {
    return this.component.locator('[data-automationid="DetailsRow"]');
  }

  private get totalItemCountLabel(): Locator {
    return this.component.locator('.col-total span');
  }

  public async openEquipment(equipmentId: string): Promise<void> {
    await this.getEquipmentItem(equipmentId).click();
  }

  public async getTotalItemCount(): Promise<number> {
    const text = await this.totalItemCountLabel.innerText();
    const match = text.match(/\d+/);

    if (!match) {
      throw new Error(`Unable to parse equipment item count from '${text}'.`);
    }

    return Number(match[0]);
  }

  public async isEquipmentDisplayed(equipmentId: string): Promise<boolean> {
    return this.getEquipmentItem(equipmentId).isVisible();
  }

  private getEquipmentItem(equipmentId: string): Locator {
    const title = this.component.locator('.row-title span').filter({
      hasText: TextMatcher.exactIgnoreCase(equipmentId),
    });

    return title.locator('xpath=ancestor::*[@data-automationid="DetailsRow"]');
  }
}
