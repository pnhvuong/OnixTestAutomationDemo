import { BaseTableComponent } from '@framework/ui/components/base-table.component';
import { expect, Locator } from '@playwright/test';

export class EquipmentTableListComponent extends BaseTableComponent {
  public static readonly LOCATOR = '.equipment-grid .table-list';

  protected override get rows(): Locator {
    return this.component.locator('[role="row"][data-automationid="DetailsRow"]');
  }

  public async openEquipment(equipmentId: string): Promise<void> {
    await this.getEquipmentIdentifier(equipmentId).click();
  }

  public async isEquipmentDisplayed(equipmentId: string): Promise<boolean> {
    return this.getEquipmentRow(equipmentId).isVisible();
  }

  public async selectEquipment(equipmentId: string): Promise<void> {
    const row = this.getEquipmentRow(equipmentId);

    await expect(row).toBeVisible();

    const checkbox = row.locator('[role="checkbox"][data-automationid="DetailsRowCheck"]');

    const isSelected = (await checkbox.getAttribute('aria-checked')) === 'true';

    if (!isSelected) {
      await checkbox.click();
    }

    await expect(checkbox).toHaveAttribute('aria-checked', 'true');
  }

  private getEquipmentIdentifier(equipmentId: string): Locator {
    return this.component
      .locator('[data-automation-key="EquipmentIdentifier"]')
      .getByRole('button', {
        name: equipmentId,
        exact: true,
      });
  }

  private getEquipmentRow(equipmentId: string): Locator {
    return this.getEquipmentIdentifier(equipmentId).locator(
      'xpath=ancestor::*[@role="row" and @data-automationid="DetailsRow"][1]',
    );
  }
}
