import { BaseFlow } from '@framework/core/base.flow';
import { getEquipmentLayoutLabel } from '@onix-work/components/equipment/toolbar/equipment-layout.ui';
import { ContextualMenuComponent } from '@onix-work/components/layout/contextual-menu.component';
import { LayoutMode } from '@onix-work/models/layout/layout-mode';
import { EquipmentPage } from '@onix-work/pages/equipment.page';
import { Page, test } from '@playwright/test';

export class EquipmentLayoutFlow extends BaseFlow {
  private readonly equipmentPage: EquipmentPage;
  private readonly layoutMenu: ContextualMenuComponent;

  constructor(page: Page) {
    super(page);
    this.equipmentPage = new EquipmentPage(page);

    this.layoutMenu = new ContextualMenuComponent(page.locator(ContextualMenuComponent.LOCATOR));
  }

  public async ensureLayoutMode(layoutMode: LayoutMode): Promise<void> {
    await test.step(`Ensure '${layoutMode.toUpperCase()}' equipment layout`, async () => {
      const currentLayout = await this.equipmentPage.getCurrentLayoutMode();

      if (currentLayout === layoutMode) {
        return;
      }

      await this.equipmentPage.openLayoutMenu();

      await this.layoutMenu.waitUntilDisplayed();
      await this.layoutMenu.selectItem(getEquipmentLayoutLabel(layoutMode));

      await this.equipmentPage.waitForLoadingToFinish();
      await this.equipmentPage.waitForLayoutMode(layoutMode);
    });
  }
}
