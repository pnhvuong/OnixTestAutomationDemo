import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';

const USERS_AND_ROLES_TABS = {
  USERS: 'tabUsers',
  ROLES: 'tabRoles',
} as const;

type UsersAndRolesTab = (typeof USERS_AND_ROLES_TABS)[keyof typeof USERS_AND_ROLES_TABS];

interface TabClickOptions {
  reloadIfActive?: boolean;
}

export class UsersAndRolesTabNavigationComponent extends BaseComponent {
  public static readonly LOCATOR = '.menu-tabs-header';

  public async openUsers(): Promise<void> {
    await this.clickTab(USERS_AND_ROLES_TABS.USERS);
  }

  public async openRoles(options?: TabClickOptions): Promise<void> {
    await this.clickTab(USERS_AND_ROLES_TABS.ROLES, options);
  }

  private async clickTab(tab: UsersAndRolesTab, options?: TabClickOptions): Promise<void> {
    const tabLocator = this.getTab(tab);

    const isSelected = await this.hasCssClass(tabLocator, 'active');

    if (isSelected && !options?.reloadIfActive) {
      return;
    }

    await this.clickWhenVisible(tabLocator);
  }

  private getTab(tab: UsersAndRolesTab): Locator {
    return this.component.locator(`.tab-header[data-tab-name="${tab}"]`);
  }
}
