import { BaseFlow } from '@framework/core/base.flow';
import {
  EQUIPMENT_PICK_VIEW_LABEL,
  getEquipmentViewLabel,
} from '@onix-work/components/equipment/toolbar/equipment-view.ui';

import { EquipmentViewsPanelComponent } from '@onix-work/components/equipment/views/equipment-views-panel.component';
import { ContextualMenuComponent } from '@onix-work/components/layout/contextual-menu.component';
import { EquipmentView } from '@onix-work/constants/equipment/equipment-view.enum';
import { EquipmentPage } from '@onix-work/pages/equipment.page';
import { expect, test, type Page } from '@playwright/test';

export class EquipmentViewFlow extends BaseFlow {
  private readonly equipmentPage: EquipmentPage;
  private readonly contextualMenu: ContextualMenuComponent;
  private readonly viewsPanel: EquipmentViewsPanelComponent;

  constructor(page: Page) {
    super(page);

    this.equipmentPage = new EquipmentPage(page);

    this.contextualMenu = new ContextualMenuComponent(
      page.locator(ContextualMenuComponent.LOCATOR),
    );

    this.viewsPanel = new EquipmentViewsPanelComponent(
      page.locator(EquipmentViewsPanelComponent.LOCATOR),
    );
  }

  public async ensureView(view: EquipmentView): Promise<void> {
    const expectedLabel = getEquipmentViewLabel(view);

    await test.step(`Ensure equipment view: ${expectedLabel}`, async () => {
      const toolbar = this.equipmentPage.toolbar;

      const currentView = await toolbar.getSelectedViewName();

      if (currentView === expectedLabel) {
        return;
      }

      await toolbar.openViewMenu();
      await this.contextualMenu.waitUntilDisplayed();

      if (await this.contextualMenu.isItemVisible(expectedLabel)) {
        await this.contextualMenu.selectItem(expectedLabel);
        await this.contextualMenu.waitUntilHidden();
      } else {
        await this.contextualMenu.selectItem(EQUIPMENT_PICK_VIEW_LABEL);
        await this.contextualMenu.waitUntilHidden();

        await this.viewsPanel.waitUntilOpened();
        await this.viewsPanel.selectView(expectedLabel);
        await this.viewsPanel.waitUntilHidden();
      }
      await this.equipmentPage.waitForLoadingToFinish();

      await expect.poll(() => toolbar.getSelectedViewName()).toBe(expectedLabel);
    });
  }
}
