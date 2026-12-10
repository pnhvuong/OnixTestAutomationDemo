import { BaseFlow } from '@framework/core/base.flow';
import { ModernDialogComponent } from '@onix-work/components/common/dialogs/modern-dialog.component';
import { EQUIPMENT_LEFT_TOOLBAR_COMMANDS } from '@onix-work/components/equipment/toolbar/equipment-left-toolbar-command';
import { CreatedEquipment } from '@onix-work/models/equipment/created-equipment';
import { EquipmentDeletionDetailsSnapshot } from '@onix-work/models/equipment/deletion/equipment-deletion-details-snapshot';
import { EquipmentRelatedItemType } from '@onix-work/models/equipment/details/equipment-details-related-item-type.enum';
import { EquipmentRelationshipType } from '@onix-work/models/equipment/details/equipment-relationship';
import { LAYOUT_MODES } from '@onix-work/models/layout/layout-mode';
import { EquipmentPage } from '@onix-work/pages/equipment.page';
import { Page, test } from '@playwright/test';
import { EquipmentDetailsFlow } from '../equipment-details.flow';
import { EquipmentLayoutFlow } from '../equipment-layout.flow';
import { EquipmentListFlow } from '../equipment-list.flow';
import { EquipmentToolbarFlow } from '../equipment-toolbar.flow';

export class EquipmentDeletionFlow extends BaseFlow {
  private readonly equipmentPage: EquipmentPage;
  private readonly equipmentLayoutFlow: EquipmentLayoutFlow;
  private readonly equipmentListFlow: EquipmentListFlow;
  private readonly equipmentDetailsFlow: EquipmentDetailsFlow;
  private readonly equipmentToolbarFlow: EquipmentToolbarFlow;

  private readonly confirmDialog: ModernDialogComponent;

  constructor(page: Page) {
    super(page);

    this.equipmentPage = new EquipmentPage(page);

    this.equipmentLayoutFlow = new EquipmentLayoutFlow(page);

    this.equipmentListFlow = new EquipmentListFlow(page);

    this.equipmentDetailsFlow = new EquipmentDetailsFlow(page);

    this.equipmentToolbarFlow = new EquipmentToolbarFlow(page);

    this.confirmDialog = new ModernDialogComponent(page.locator(ModernDialogComponent.LOCATOR));
  }

  public async captureDetailsSnapshot(): Promise<EquipmentDeletionDetailsSnapshot> {
    return test.step('Capture equipment deletion details', async () => {
      const details = await this.equipmentPage.getActiveDetails();
      const relatedItems = details.relatedItems;

      const [jobs, issues, documents, pictures, relationship, maps, projectCount] =
        await Promise.all([
          relatedItems.getItemCount(EquipmentRelatedItemType.JOBS),
          relatedItems.getItemCount(EquipmentRelatedItemType.ISSUES),
          relatedItems.getItemCount(EquipmentRelatedItemType.DOCUMENTS),
          relatedItems.getItemCount(EquipmentRelatedItemType.PICTURES),
          relatedItems.getEquipmentRelationship(),
          relatedItems.getItemCount(EquipmentRelatedItemType.MAPS),
          details.sections.projects.getCount(),
        ]);

      return {
        hasJob: jobs > 0,
        hasIssue: issues > 0,
        hasDocument: documents > 0,
        hasPicture: pictures > 0,
        isMainEquipment: relationship.type === EquipmentRelationshipType.MAIN,
        hasMap: maps > 0,
        hasProject: projectCount > 0,
      };
    });
  }

  public async openConfirmationFromToolbar(equipment: CreatedEquipment): Promise<void> {
    await test.step(`Open delete confirmation for equipment '${equipment.equipmentIdentifier}' from toolbar`, async () => {
      await this.prepareEquipmentForToolbarAction(equipment);

      await this.equipmentToolbarFlow.selectAction(EQUIPMENT_LEFT_TOOLBAR_COMMANDS.DELETE);

      await this.confirmDialog.waitUntilDisplayed();
    });
  }

  public async openConfirmationFromDetails(): Promise<void> {
    await test.step('Open equipment delete confirmation from details', async () => {
      await this.equipmentDetailsFlow.selectDeleteAction();

      await this.confirmDialog.waitUntilDisplayed();
    });
  }

  public async cancelDeletion(): Promise<void> {
    await test.step('Cancel equipment deletion', async () => {
      await this.confirmDialog.cancel();
    });
  }

  public async confirmDeletion(): Promise<void> {
    await test.step('Confirm equipment deletion', async () => {
      await this.confirmDialog.confirm();

      await this.equipmentPage.waitForLoadingToFinish();
    });
  }

  private async prepareEquipmentForToolbarAction(equipment: CreatedEquipment): Promise<void> {
    await this.equipmentLayoutFlow.ensureLayoutMode(LAYOUT_MODES.TABLE);

    if (await this.equipmentPage.tableDetailsPanel.isDisplayed()) {
      await this.equipmentPage.tableDetailsPanel.close();
    }

    await this.equipmentListFlow.selectEquipmentInTable(equipment);
  }
}
