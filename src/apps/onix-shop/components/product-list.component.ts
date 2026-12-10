import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class ProductListComponent extends BaseComponent {
  public static readonly LOCATOR = '.product-list__container';

  private get header(): Locator {
    return this.component.locator('.product-list__header');
  }

  private get loginSection(): Locator {
    return this.component.locator('.product-list__login-panel');
  }

  private get signInButton(): Locator {
    return this.loginSection.getByRole('button', {
      name: 'Sign in with Onix account',
    });
  }

  private get unauthorizedPanel(): Locator {
    return this.component.locator('.product-list__unauthorize-panel');
  }

  private get productGrid(): Locator {
    return this.component.locator('.product-list__grid');
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.header).toBeVisible();
    await expect(this.productGrid).toBeVisible();
  }

  public async navigateToLoginPage(): Promise<void> {
    await this.signInButton.click();
  }

  public async isOrderingUnavailable(): Promise<boolean> {
    return this.unauthorizedPanel.isVisible();
  }

  public async isSignInAvailable(): Promise<boolean> {
    return this.loginSection.isVisible();
  }
}
