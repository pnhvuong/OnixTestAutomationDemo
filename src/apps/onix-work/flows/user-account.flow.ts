import { AccountPanelComponent } from '@onix-work/components/layout/account-panel.component';
import { HeaderComponent } from '@onix-work/components/layout/header.component';
import { UserAccountDetails } from '@onix-work/models/user-account-details';
import { Page, test } from '@playwright/test';
import { BaseFlow } from '@framework/core/base.flow';

export class UserAccountFlow extends BaseFlow {
  private readonly header: HeaderComponent;
  private readonly accountPanel: AccountPanelComponent;

  public constructor(page: Page) {
    super(page);

    this.header = new HeaderComponent(page.locator(HeaderComponent.LOCATOR));

    this.accountPanel = new AccountPanelComponent(page.locator(AccountPanelComponent.LOCATOR));
  }

  public async getLoggedInUserAccountDetails(): Promise<UserAccountDetails> {
    return await test.step('Get logged-in user account details', async () => {
      await this.openAccountPanel();

      return this.accountPanel.getAccountDetails();
    });
  }

  private async openAccountPanel(): Promise<void> {
    await this.header.openAccountPanel();
    await this.accountPanel.waitUntilDisplayed();
  }
}
