import { BaseFlow } from '@framework/core/base.flow';
import { MainNavigationComponent } from '@onix-console/components/layout/main-navigation.component';
import { LoginPage } from '@onix-console/pages/login.page';
import { MicrosoftLoginPage } from '@onix-console/pages/microsoft-login-page';
import { Page, test } from '@playwright/test';

export class LoginFlow extends BaseFlow {
  private readonly loginPage: LoginPage;

  private readonly mainNavigation: MainNavigationComponent;

  constructor(page: Page) {
    super(page);

    this.loginPage = new LoginPage(page);

    this.mainNavigation = new MainNavigationComponent(
      page.locator(MainNavigationComponent.LOCATOR),
    );
  }

  public async login(email: string, password: string): Promise<void> {
    await test.step('Login with Microsoft account', async () => {
      await this.loginPage.open();
      await this.loginPage.waitUntilLoaded();

      const popup = await this.loginPage.openMicrosoftAuthenticationPopup();

      const microsoftLoginPage = new MicrosoftLoginPage(popup);
      await microsoftLoginPage.login(email, password);

      await this.mainNavigation.waitUntilDisplayed();
    });
  }
}
