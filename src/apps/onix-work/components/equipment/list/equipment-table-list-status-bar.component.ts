import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';

export class EquipmentTableListStatusBarComponent extends BaseComponent {
  public static readonly LOCATOR = '.equipment-grid-status-bar';

  private get totalItemCount(): Locator {
    return this.component.locator('.caption + .text');
  }

  public async getTotalItemCount(): Promise<number> {
    const text = (await this.totalItemCount.innerText()).trim();

    const count = Number(text);

    if (Number.isNaN(count)) {
      throw new Error(`Invalid equipment total item count: '${text}'.`);
    }

    return count;
  }
}
