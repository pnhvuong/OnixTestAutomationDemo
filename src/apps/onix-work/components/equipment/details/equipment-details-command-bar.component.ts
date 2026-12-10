import { BaseComponent } from '@framework/ui/components/base.component';

import { EquipmentDetailsAction } from '@onix-work/models/equipment/details/equipment-details-action.enum';
import { Locator } from '@playwright/test';
import { getEquipmentDetailsActionLabel } from './equipment-details-action.ui';

export class EquipmentDetailsCommandBarComponent extends BaseComponent {
  public static readonly LOCATOR = '.bottom-actions .ms-CommandBar';

  private get overflowButton(): Locator {
    return this.component.locator('.ms-CommandBar-overflowButton');
  }

  public async isActionVisible(action: EquipmentDetailsAction): Promise<boolean> {
    return this.getAction(action).isVisible();
  }

  public async clickAction(action: EquipmentDetailsAction): Promise<void> {
    await this.getAction(action).click();
  }

  public async openOverflowMenu(): Promise<void> {
    await this.overflowButton.click();
  }

  private getAction(action: EquipmentDetailsAction): Locator {
    return this.component.getByRole('menuitem', {
      name: getEquipmentDetailsActionLabel(action),
      exact: true,
    });
  }
}
