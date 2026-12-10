import { BaseFlow } from '@framework/core/base.flow';
import { SecondaryNavigationComponent } from '@onix-admin/components/secondary-navigation.component';
import { SidebarNavigationComponent } from '@onix-admin/components/sidebar-navigation.component';
import { UnsavedChangesAction } from '@onix-admin/constants/dialog-actions';
import { NavigationTarget } from '@onix-admin/constants/navigation';
import { SearchLimitsPage } from '@onix-admin/pages/company-defaults/search-limits.page';
import { Page, test } from '@playwright/test';

type NavigationMenuType = 'sidebar' | 'secondary';

export class SearchLimitsFlow extends BaseFlow {
  private readonly searchLimitsPage: SearchLimitsPage;
  private readonly sidebarNavigation: SidebarNavigationComponent;
  private readonly secondaryNavigation: SecondaryNavigationComponent;

  constructor(page: Page) {
    super(page);

    this.searchLimitsPage = new SearchLimitsPage(page);

    this.sidebarNavigation = new SidebarNavigationComponent(
      page.locator(SidebarNavigationComponent.LOCATOR),
    );

    this.secondaryNavigation = new SecondaryNavigationComponent(
      page.locator(SecondaryNavigationComponent.LOCATOR),
    );
  }

  public async openSearchLimits(): Promise<void> {
    await test.step('Open Search Limits directly', async () => {
      await this.searchLimitsPage.open();
      await this.searchLimitsPage.waitUntilLoaded();
    });
  }

  public async updateSearchLimit(value: number): Promise<void> {
    await test.step(`Update Search limits to '${value}'`, async () => {
      await this.searchLimitsPage.setSearchLimit(String(value));
      await this.searchLimitsPage.save();

      await this.searchLimitsPage.loadingOverlay.waitUntilHidden();
      await this.searchLimitsPage.waitUntilLoaded();
    });
  }

  public async navigateToAndDiscardChanges(
    target: NavigationTarget,
    menuType: NavigationMenuType = 'sidebar',
  ): Promise<void> {
    await test.step('Navigate and discard unsaved changes', async () => {
      if (menuType === 'secondary') {
        if (!('secondary' in target)) {
          throw new Error('Secondary navigation is not available for this target.');
        }

        await this.secondaryNavigation.selectMenu(target.secondary);
      } else {
        await this.sidebarNavigation.selectMenu(target.sidebar);
      }

      const dialog = this.searchLimitsPage.unsavedChangesDialog;

      await dialog.waitUntilLoaded();
      await dialog.clickAction(UnsavedChangesAction.DISCARD);
      await dialog.waitUntilHidden();
    });
  }
}
