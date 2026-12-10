import { SettingsUsersAndRolesPage } from '@onix-work/pages/settings/settings-users-and-roles.page';
import { Page, test } from '@playwright/test';
import { BaseFlow } from '../../../../framework/core/base.flow';

export class SettingUsersFlow extends BaseFlow {
  private readonly usersAndRolesPage: SettingsUsersAndRolesPage;

  constructor(page: Page) {
    super(page);

    this.usersAndRolesPage = new SettingsUsersAndRolesPage(page);
  }

  public async getUserLastLogin(email: string): Promise<string | null> {
    return test.step(`Get last login for user '${email}'`, async () => {
      await this.usersAndRolesPage.navigateTo();
      await this.usersAndRolesPage.openUsersTab();

      const usersTab = this.usersAndRolesPage.usersTab;

      await usersTab.searchUserByEmail(email);
      await this.usersAndRolesPage.waitForLoadingToFinish();

      return usersTab.getLastLogin(email);
    });
  }

  public async scrollToUserLastLogin(email: string): Promise<void> {
    await this.usersAndRolesPage.usersTab.scrollToUserLastLogin(email);
  }
}
