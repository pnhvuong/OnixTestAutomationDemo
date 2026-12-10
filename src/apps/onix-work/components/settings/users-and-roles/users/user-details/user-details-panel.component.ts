import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';
import { MainTabComponent } from './main-tab.component';

const USER_DETAILS_TAB = {
  MAIN: 'tabUserDetailsMain',
  CONTROL_CATEGORIES: 'tabUserDetailsControlCategories',
  PRIVILEGES: 'tabPrivilege',
} as const;

type UserDetailsTab = (typeof USER_DETAILS_TAB)[keyof typeof USER_DETAILS_TAB];

export class UserDetailsPanelComponent extends BaseComponent {
  public static readonly LOCATOR = '#companyUsersRolesRightPanel .right-panel-content';

  private get tabHeader(): Locator {
    return this.component.locator('.menu-tabs-header');
  }

  private get mainTab(): MainTabComponent {
    return new MainTabComponent(this.component.locator(MainTabComponent.LOCATOR));
  }

  public async waitUntilOpened(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.tabHeader).toBeVisible();
  }

  public async openMainTab(): Promise<void> {
    await this.clickTab(USER_DETAILS_TAB.MAIN);
    await this.mainTab.waitUntilLoaded();
  }

  public async selectRole(roleName: string): Promise<boolean> {
    return this.mainTab.selectRole(roleName);
  }

  public async selectLicense(licenseName: string): Promise<boolean> {
    return this.mainTab.selectLicense(licenseName);
  }

  public async selectAccountStatus(state: string): Promise<boolean> {
    return this.mainTab.selectAccountStatus(state);
  }

  public async saveMainChanges(): Promise<void> {
    await this.mainTab.saveChanges();
  }

  public async getSelectedRole(): Promise<string> {
    return this.mainTab.getSelectedRole();
  }

  public async getSelectedLicense(): Promise<string> {
    return this.mainTab.getSelectedLicense();
  }

  public async getSelectedAccountStatus(): Promise<string> {
    return this.mainTab.getSelectedAccountStatus();
  }

  private async clickTab(tab: UserDetailsTab): Promise<void> {
    const tabLocator = this.getTab(tab);

    if (await this.hasCssClass(tabLocator, 'active')) {
      return;
    }

    await this.clickWhenVisible(tabLocator);
  }

  private getTab(tab: UserDetailsTab) {
    return this.tabHeader.locator(`.tab-header[data-tab-name="${tab}"]`);
  }
}
