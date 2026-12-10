import { BaseFlow } from '@framework/core/base.flow';
import { EquipmentLeftToolbarCommand } from '@onix-work/components/equipment/toolbar/equipment-left-toolbar-command';
import { ContextualMenuComponent } from '@onix-work/components/layout/contextual-menu.component';
import { EquipmentPage } from '@onix-work/pages/equipment.page';
import { Page, test } from '@playwright/test';

export class EquipmentToolbarFlow extends BaseFlow {
  private readonly equipmentPage: EquipmentPage;
  private readonly contextualMenu: ContextualMenuComponent;

  constructor(page: Page) {
    super(page);

    this.equipmentPage = new EquipmentPage(page);

    this.contextualMenu = new ContextualMenuComponent(
      page.locator(ContextualMenuComponent.LOCATOR),
    );
  }

  public async selectAction(command: EquipmentLeftToolbarCommand): Promise<void> {
    await test.step(`Select equipment toolbar action: '${command.displayName}'`, async () => {
      const toolbar = this.equipmentPage.toolbar;

      if (await toolbar.hasCommandButton(command)) {
        await toolbar.executeLeftCommand(command);
        return;
      }

      await toolbar.openOverflowMenu();
      await this.contextualMenu.waitUntilDisplayed();

      await this.contextualMenu.selectItem(command.iconName);
    });
  }
}
