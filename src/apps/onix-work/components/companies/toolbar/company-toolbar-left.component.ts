import { BaseToolbarLeftComponent } from '@onix-work/components/layout/modern-page/header/base-toolbar-left.component';
import { Locator } from '@playwright/test';

export class CompanyToolbarLeftComponent extends BaseToolbarLeftComponent {
  public static readonly LOCATOR = '.company-module-toolbar-left';

  protected get commandBar(): Locator {
    return this.component.locator('.oa-company-companyToolBar-commandBar');
  }

  protected get overflowButton(): Locator {
    return this.commandBar.locator('.ms-CommandBar-overflowButton');
  }

  private get newButton(): Locator {
    return this.component.locator('.oa-company-companyToolBar-addButton');
  }

  public async clickNewButton(): Promise<void> {
    await this.newButton.click();
  }

  public async openOverflowMenu(): Promise<void> {
    await this.clickWhenVisible(this.overflowButton);
  }
}
