import { BasePage } from '@framework/ui/pages/base.page';
import { expect, Locator } from '@playwright/test';

export class ShopAccessGatePage extends BasePage {
  private get passwordGateForm(): Locator {
    return this.page.locator('.password-gate__form');
  }

  private get passwordInput(): Locator {
    return this.passwordGateForm.locator('#password-input');
  }

  private get rememberCheckbox(): Locator {
    return this.passwordGateForm.locator('.password-gate__rememberMe-row input[type="checkbox"]');
  }

  private get accessButton(): Locator {
    return this.passwordGateForm.locator('.password-gate__button-row button[type="submit"]');
  }

  public async isDisplayed(): Promise<boolean> {
    return this.passwordGateForm.isVisible();
  }

  public async waitUntilLoaded(): Promise<void> {
    await expect(this.passwordGateForm).toBeVisible();
  }

  public async waitUntilGateOrContentLoaded(pageContent: Locator): Promise<void> {
    await expect(this.passwordGateForm.or(pageContent).first()).toBeVisible();
  }

  public async accessApp(password: string): Promise<void> {
    await this.passwordInput.fill(password);
    await this.rememberCheckbox.check();
    await this.accessButton.click();
  }
}
