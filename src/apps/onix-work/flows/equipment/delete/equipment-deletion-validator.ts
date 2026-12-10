import { ModernDialogComponent } from '@onix-work/components/common/dialogs/modern-dialog.component';
import { CreatedEquipment } from '@onix-work/models/equipment/created-equipment';
import { expect, Page, test } from '@playwright/test';
import { EquipmentListFlow } from '../equipment-list.flow';

export class EquipmentDeletionValidator {
  private readonly equipmentListFlow: EquipmentListFlow;
  private readonly confirmDialog: ModernDialogComponent;

  constructor(page: Page) {
    this.confirmDialog = new ModernDialogComponent(page.locator(ModernDialogComponent.LOCATOR));

    this.equipmentListFlow = new EquipmentListFlow(page);
  }

  public async verifyConfirmationDisplayed(): Promise<void> {
    await test.step('Verify equipment deletion confirmation is displayed', async () => {
      await expect
        .poll(() => this.confirmDialog.isDisplayed(), {
          message: 'Equipment deletion confirmation dialog should be displayed',
        })
        .toBe(true);
    });
  }

  public async verifyConfirmationClosed(): Promise<void> {
    await test.step('Verify equipment deletion confirmation is closed', async () => {
      await expect
        .poll(() => this.confirmDialog.isDisplayed(), {
          message: 'Equipment deletion confirmation dialog should be closed',
        })
        .toBe(false);
    });
  }

  public async verifyConfirmationContent(
    expectedTitle: string,
    expectedMessage: string,
  ): Promise<void> {
    await test.step('Verify equipment deletion confirmation content', async () => {
      await expect
        .poll(() => this.confirmDialog.getTitle(), {
          message: 'Equipment deletion confirmation title should match',
        })
        .toBe(expectedTitle);

      await expect
        .poll(() => this.confirmDialog.getMessage(), {
          message: 'Equipment deletion confirmation message should match',
        })
        .toBe(expectedMessage);
    });
  }

  public async verifyEquipmentExists(equipment: CreatedEquipment): Promise<void> {
    await test.step(`Verify equipment '${equipment.equipmentIdentifier}' exists`, async () => {
      await expect
        .poll(() => this.equipmentListFlow.isEquipmentDisplayed(equipment.equipmentIdentifier), {
          message: `Equipment '${equipment.equipmentIdentifier}' should exist`,
        })
        .toBe(true);
    });
  }

  public async verifyEquipmentDeleted(equipment: CreatedEquipment): Promise<void> {
    await test.step(`Verify equipment '${equipment.equipmentIdentifier}' is deleted`, async () => {
      await expect
        .poll(() => this.equipmentListFlow.isEquipmentDisplayed(equipment.equipmentIdentifier), {
          message: `Equipment '${equipment.equipmentIdentifier}' should be deleted`,
        })
        .toBe(false);
    });
  }

  public async verifyEquipmentCount(expectedCount: number): Promise<void> {
    await test.step(`Verify equipment count is ${expectedCount}`, async () => {
      await expect
        .poll(() => this.equipmentListFlow.getTotalItemCount(), {
          message: `Equipment count should be ${expectedCount}`,
        })
        .toBe(expectedCount);
    });
  }
}
