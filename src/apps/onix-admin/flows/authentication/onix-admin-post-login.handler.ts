import { WaitUtil } from '@framework/utils/wait.util';
import { SidebarNavigationComponent } from '@onix-admin/components/sidebar-navigation.component';
import { NoAccessPage } from '@onix-admin/pages/no-access.page';

import { Page } from '@playwright/test';
import { PostLoginHandler } from '@shared/flows/auth/post-login-handler';
import { ApplicationAccessResult } from '@shared/models/auth/application-access-result';

export class OnixAdminPostLoginHandler implements PostLoginHandler {
  private readonly noAccessPage: NoAccessPage;
  private readonly sidebarNavigation: SidebarNavigationComponent;

  public constructor(page: Page) {
    this.noAccessPage = new NoAccessPage(page);

    this.sidebarNavigation = new SidebarNavigationComponent(
      page.locator(SidebarNavigationComponent.LOCATOR),
    );
  }

  public async handle(): Promise<ApplicationAccessResult> {
    const accessResult = await this.waitForAccessResult();

    if (accessResult === ApplicationAccessResult.ACCESS_GRANTED) {
      await this.sidebarNavigation.waitUntilLoaded();
    }

    return accessResult;
  }

  private async waitForAccessResult(): Promise<ApplicationAccessResult> {
    return WaitUtil.waitForResult(() => this.detectLoginAccessResult(), {
      timeout: 30_000,
      message: 'Failed to detect post-login access state',
    });
  }

  private async detectLoginAccessResult(): Promise<ApplicationAccessResult | null> {
    if (this.noAccessPage.isCurrentPage()) {
      await this.noAccessPage.waitUntilLoaded();
      return ApplicationAccessResult.ACCESS_DENIED;
    }

    if (await this.sidebarNavigation.isDisplayed()) {
      return ApplicationAccessResult.ACCESS_GRANTED;
    }

    return null;
  }
}
