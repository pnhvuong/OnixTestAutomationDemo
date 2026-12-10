import { BaseFlow } from '@framework/core/base.flow';
import { getEquipmentDetailsActionLabel } from '@onix-work/components/equipment/details/equipment-details-action.ui';
import { EquipmentDetailsComponent } from '@onix-work/components/equipment/details/equipment-details.component';
import { ContextualMenuComponent } from '@onix-work/components/layout/contextual-menu.component';
import { EquipmentDetailsAction } from '@onix-work/models/equipment/details/equipment-details-action.enum';
import { EquipmentPage } from '@onix-work/pages/equipment.page';
import { Page, test } from '@playwright/test';

export class EquipmentDetailsFlow extends BaseFlow {
  private readonly equipmentPage: EquipmentPage;
  private readonly contextualMenu: ContextualMenuComponent;

  constructor(page: Page) {
    super(page);

    this.equipmentPage = new EquipmentPage(page);

    this.contextualMenu = new ContextualMenuComponent(
      page.locator(ContextualMenuComponent.LOCATOR),
    );
  }

  public async closeDetailsPanelIfNeeded(): Promise<void> {
    await test.step('Close equipment details panel if needed', async () => {
      const tableDetailsPanel = this.equipmentPage.tableDetailsPanel;
      if (await tableDetailsPanel.isDisplayed()) {
        await tableDetailsPanel.close();
      }
    });
  }

  public async selectDeleteAction(): Promise<void> {
    await test.step('Open equipment deletion confirmation', async () => {
      await this.selectAction(EquipmentDetailsAction.DELETE);
    });
  }

  private async selectAction(action: EquipmentDetailsAction): Promise<void> {
    const commandBar = (await this.getActiveDetails()).commandBar;

    if (await commandBar.isActionVisible(action)) {
      await commandBar.clickAction(action);
      return;
    }

    await commandBar.openOverflowMenu();

    await this.contextualMenu.waitUntilDisplayed();
    await this.contextualMenu.selectItem(getEquipmentDetailsActionLabel(action));
  }

  private async getActiveDetails(): Promise<EquipmentDetailsComponent> {
    return this.equipmentPage.getActiveDetails();
  }
}
