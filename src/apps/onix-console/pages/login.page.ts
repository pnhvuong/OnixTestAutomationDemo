import { BasePage } from '@framework/ui/pages/base.page';
import { AppRoutes } from '@onix-console/constants/app-routes';
import { expect, Locator, Page } from '@playwright/test';

export class LoginPage extends BasePage {
  protected override readonly path = AppRoutes.LOGIN;

  private get loginContainer(): Locator {
    return this.page.locator('.login-container');
  }

  private get signInWithMicrosoftButton(): Locator {
    return this.page.getByRole('button', { name: 'Sign in with Microsoft' });
  }

  public async open(): Promise<void> {
    await this.navigateTo(this.path);
  }

  public async waitUntilLoaded(): Promise<void> {
    await expect(this.loginContainer).toBeVisible();
  }

  public async openMicrosoftAuthenticationPopup(): Promise<Page> {
    const [popup] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.signInWithMicrosoftButton.click(),
    ]);

    return popup;
  }
}
