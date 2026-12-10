import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';

export class EquipmentDetailsProjectsSectionComponent extends BaseComponent {
  public static readonly LOCATOR =
    '.equipment-detail-collapse:has(.oa-equipment-detail-sections-countProjects)';

  private get title(): Locator {
    return this.component.locator('.oa-equipment-detail-sections-countProjects');
  }

  public async getCount(): Promise<number> {
    const text = await this.title.innerText();

    return this.parseCount(text);
  }

  private parseCount(text: string): number {
    const match = text.match(/\((\d+)\)/);

    if (!match) {
      throw new Error(`Unable to parse project count from '${text}'.`);
    }

    return Number(match[1]);
  }
}
