import { LegacyDialogComponent } from '@onix-work/components/common/dialogs/legacy-dialog.component';
import { AddNewRoleDialogComponent } from '@onix-work/components/settings/users-and-roles/roles/add-new-role-dialog.component';
import { RolesTabComponent } from '@onix-work/components/settings/users-and-roles/roles/roles-tab.component';
import { UsersAndRolesTabNavigationComponent } from '@onix-work/components/settings/users-and-roles/users-and-roles-tab-navigation.component';
import { UserDetailsPanelComponent } from '@onix-work/components/settings/users-and-roles/users/user-details/user-details-panel.component';
import { UsersTabComponent } from '@onix-work/components/settings/users-and-roles/users/users-tab.component';
import { SettingsMenu } from '@onix-work/constants/settings/settings-menu';
import { BaseSettingsPage } from './base-settings.page';

export class SettingsUsersAndRolesPage extends BaseSettingsPage {
  private get tabNavigation() {
    return new UsersAndRolesTabNavigationComponent(
      this.page.locator(UsersAndRolesTabNavigationComponent.LOCATOR),
    );
  }

  public get usersTab(): UsersTabComponent {
    return new UsersTabComponent(this.page.locator(UsersTabComponent.LOCATOR));
  }

  public get rolesTab(): RolesTabComponent {
    return new RolesTabComponent(this.page.locator(RolesTabComponent.LOCATOR));
  }

  public get addNewRoleDialog(): AddNewRoleDialogComponent {
    return new AddNewRoleDialogComponent(this.page.locator(AddNewRoleDialogComponent.LOCATOR));
  }

  public get userDetailsPanel(): UserDetailsPanelComponent {
    return new UserDetailsPanelComponent(this.page.locator(UserDetailsPanelComponent.LOCATOR));
  }

  public get legacyDialog(): LegacyDialogComponent {
    return new LegacyDialogComponent(this.page.locator(LegacyDialogComponent.LOCATOR));
  }

  public async navigateTo(): Promise<void> {
    await super.open();

    await this.settingsNavigation.clickMenu(SettingsMenu.USERS_AND_ROLES);
    await this.waitForLoadingToFinish();

    await this.usersTab.waitUntilLoaded();
  }

  public async openUsersTab(): Promise<void> {
    await this.tabNavigation.openUsers();

    await this.waitForLoadingToFinish();
    await this.usersTab.waitUntilLoaded();
  }

  public async openRolesTab(): Promise<void> {
    await this.tabNavigation.openRoles();

    await this.waitForLoadingToFinish();
    await this.rolesTab.waitUntilLoaded();
  }

  public async reloadRolesTab(): Promise<void> {
    await this.tabNavigation.openRoles({
      reloadIfActive: true,
    });

    await this.waitForLoadingToFinish();
    await this.rolesTab.waitUntilLoaded();
  }
}
