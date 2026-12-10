import { BaseFlow } from '@framework/core/base.flow';
import { EquipmentView } from '@onix-work/constants/equipment/equipment-view.enum';
import { CreatedEquipment } from '@onix-work/models/equipment/created-equipment';
import { LAYOUT_MODES, LayoutMode } from '@onix-work/models/layout/layout-mode';
import { EquipmentPage } from '@onix-work/pages/equipment.page';
import { Page, test } from '@playwright/test';
import { EquipmentFilterFlow } from './equipment-filter.flow';
import { EquipmentViewFlow } from './equipment-view.flow';

export class EquipmentListFlow extends BaseFlow {
  private readonly equipmentPage: EquipmentPage;
  private readonly equipmentFilterFlow: EquipmentFilterFlow;
  private readonly equipmentViewFlow: EquipmentViewFlow;

  constructor(page: Page) {
    super(page);

    this.equipmentPage = new EquipmentPage(page);
    this.equipmentFilterFlow = new EquipmentFilterFlow(page);
    this.equipmentViewFlow = new EquipmentViewFlow(page);
  }

  public async openEquipmentList(): Promise<void> {
    await test.step('Open Equipment list', async () => {
      await this.equipmentPage.open();
    });
  }

  public async findEquipment(equipment: CreatedEquipment): Promise<void> {
    await test.step(`Find equipment '${equipment.equipmentIdentifier}'`, async () => {
      await this.find(equipment);
    });
  }

  public async findAndOpenEquipment(equipment: CreatedEquipment): Promise<void> {
    await test.step(`Find and open equipment '${equipment.equipmentIdentifier}'`, async () => {
      await this.find(equipment);

      const layoutMode = await this.equipmentPage.getCurrentLayoutMode();
      await this.equipmentViewFlow.ensureView(EquipmentView.ALL_EQUIPMENT);

      await this.openEquipment(equipment.equipmentIdentifier, layoutMode);
    });
  }

  public async getTotalItemCount(): Promise<number> {
    return test.step('Get total equipment count', async () => {
      const layoutMode = await this.equipmentPage.getCurrentLayoutMode();

      switch (layoutMode) {
        case LAYOUT_MODES.TABLE:
          return this.equipmentPage.tableListStatusBar.getTotalItemCount();

        case LAYOUT_MODES.SPLIT:
          return this.equipmentPage.splitList.getTotalItemCount();

        default:
          throw new Error(`Unsupported equipment layout: '${layoutMode}'.`);
      }
    });
  }

  public async isEquipmentDisplayed(equipmentId: string): Promise<boolean> {
    return test.step(`Check equipment '${equipmentId}' is displayed`, async () => {
      const layoutMode = await this.equipmentPage.getCurrentLayoutMode();

      switch (layoutMode) {
        case LAYOUT_MODES.TABLE:
          return this.equipmentPage.tableList.isEquipmentDisplayed(equipmentId);

        case LAYOUT_MODES.SPLIT:
          return this.equipmentPage.splitList.isEquipmentDisplayed(equipmentId);

        default:
          throw new Error(`Unsupported equipment layout mode: '${layoutMode}'.`);
      }
    });
  }

  public async selectEquipmentInTable(equipment: CreatedEquipment): Promise<void> {
    await test.step(`Select equipment '${equipment.equipmentIdentifier}' in table`, async () => {
      await this.equipmentPage.tableList.selectEquipment(equipment.equipmentIdentifier);
    });
  }

  private async find(equipment: CreatedEquipment): Promise<void> {
    await this.equipmentFilterFlow.filterByGlobalId(equipment.globalId);
  }

  private async openEquipment(equipmentId: string, layoutMode: LayoutMode): Promise<void> {
    switch (layoutMode) {
      case LAYOUT_MODES.TABLE:
        await this.equipmentPage.tableList.openEquipment(equipmentId);

        await this.equipmentPage.tableDetailsPanel.waitUntilOpened();
        break;

      case LAYOUT_MODES.SPLIT:
        await this.equipmentPage.splitList.openEquipment(equipmentId);

        await this.equipmentPage.splitDetails.waitUntilLoaded();
        break;

      default:
        throw new Error(`Unsupported Equipment layout mode: ${layoutMode}`);
    }
  }
}
