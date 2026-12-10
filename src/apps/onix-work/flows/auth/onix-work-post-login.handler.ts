import { WaitUtil } from '@framework/utils/wait.util';
import { MainNavigationComponent } from '@onix-work/components/layout/main-navigation.component';
import { NoAccessPage } from '@onix-work/pages/system/no-access.page';
import { SystemMessagePage } from '@onix-work/pages/system/system-message.page';
import { Page } from '@playwright/test';
import { PostLoginHandler } from '@shared/flows/auth/post-login-handler';
import { ApplicationAccessResult } from '@shared/models/auth/application-access-result';

export class OnixWorkPostLoginHandler implements PostLoginHandler {
  private readonly systemMessagePage: SystemMessagePage;
  private readonly noAccessPage: NoAccessPage;
  private readonly mainNavigation: MainNavigationComponent;

  public constructor(page: Page) {
    this.systemMessagePage = new SystemMessagePage(page);
    this.noAccessPage = new NoAccessPage(page);

    this.mainNavigation = new MainNavigationComponent(
      page.locator(MainNavigationComponent.LOCATOR),
    );
  }

  public async handle(): Promise<ApplicationAccessResult> {
    await this.handleSystemMessageIfPresent();

    const accessResult = await this.waitForAccessResult();

    if (accessResult === ApplicationAccessResult.ACCESS_GRANTED) {
      await this.mainNavigation.waitUntilLoaded();
    }

    return accessResult;
  }

  private async handleSystemMessageIfPresent(): Promise<void> {
    if (!this.systemMessagePage.isCurrentPage()) {
      return;
    }

    await this.systemMessagePage.dismiss();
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

    if (await this.mainNavigation.isDisplayed()) {
      return ApplicationAccessResult.ACCESS_GRANTED;
    }

    return null;
  }
}
