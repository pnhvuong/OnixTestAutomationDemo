import { BaseToolbarLeftComponent } from '@onix-work/components/layout/modern-page/header/base-toolbar-left.component';
import { expect, Locator } from '@playwright/test';

export class EquipmentToolbarLeftComponent extends BaseToolbarLeftComponent {
  public static readonly LOCATOR = '.tool-bar-left';

  protected get commandBar(): Locator {
    return this.component.locator('.command-bar-wrapper');
  }

  private get newButton(): Locator {
    return this.component.locator('button:has([class="add-new-btn"])');
  }

  private get overflowButton(): Locator {
    return this.commandBar.locator('.ms-CommandBar-overflowButton');
  }

  public async waitUntilLoaded(): Promise<void> {
    await expect(this.newButton).toBeEnabled();
  }

  public async clickNewButton(): Promise<void> {
    await this.newButton.click();
  }

  public async openOverflowMenu(): Promise<void> {
    await this.clickWhenVisible(this.overflowButton);
  }
}
