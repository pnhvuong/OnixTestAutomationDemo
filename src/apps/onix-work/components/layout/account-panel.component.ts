import { BaseComponent } from '@framework/ui/components/base.component';
import { UserAccountDetails } from '@onix-work/models/user-account-details';
import { Locator } from '@playwright/test';

export class AccountPanelComponent extends BaseComponent {
  public static readonly LOCATOR = '#accountBoxPanel';

  private get companyName(): Locator {
    return this.component.locator('.company');
  }

  private get signoutButton(): Locator {
    return this.component.locator('.signout-button');
  }

  private get userName(): Locator {
    return this.component.locator('.accountDetails .name');
  }

  private get email(): Locator {
    return this.component.locator('.accountDetails .email');
  }

  public async getAccountDetails(): Promise<UserAccountDetails> {
    return {
      companyName: (await this.companyName.innerText()).trim(),
      userName: (await this.userName.innerText()).trim(),
      email: (await this.email.innerText()).trim(),
    };
  }

  public async signout(): Promise<void> {
    await this.signoutButton.click();
  }
}
