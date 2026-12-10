import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class LoginFormComponent extends BaseComponent {
  public static readonly LOCATOR = '.login-wrapper .login-section';

  private get emailStep(): Locator {
    return this.component.locator('#email-page');
  }

  private get emailInput(): Locator {
    return this.component.locator('#email-page-email');
  }

  private get continueButton(): Locator {
    return this.component.locator('#submit-email');
  }

  private get invalidEmailMessage(): Locator {
    return this.component.locator('#email-page #invalid-email-message');
  }

  private get emailRateLimitMessage(): Locator {
    return this.component.locator('.email-form .request-too-many-times');
  }

  private get passwordStep(): Locator {
    return this.component.locator('#password-page');
  }

  private get passwordInput(): Locator {
    return this.component.locator('#Password');
  }

  private get signInButton(): Locator {
    return this.component.locator('#submit-login-form');
  }

  private get emptyPasswordMessage(): Locator {
    return this.component.locator('#empty-password-message');
  }

  private get wrongCredentialMessage(): Locator {
    return this.component.locator('#wrong-login');
  }

  private get passwordRateLimitMessage(): Locator {
    return this.component.locator('#password-page .request-too-many-times');
  }

  private get noRequireTwoFactorStep(): Locator {
    return this.component.locator('#introduction-no-require-two-factor');
  }

  private get requireTwoFactorStep(): Locator {
    return this.component.locator('#introduction-require-two-factor');
  }

  private get setupTwoFactorStep(): Locator {
    return this.component.locator('#two-factor-page');
  }

  private get skipForNowXDaysButton(): Locator {
    return this.component.locator('#defer-button');
  }

  public async waitForEmailStepLoaded(): Promise<void> {
    await expect(this.emailStep).toBeVisible();
  }

  public async inputEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  public async clickContinueButton(): Promise<void> {
    await this.continueButton.click();
  }

  public async isPasswordStepVisible(): Promise<boolean> {
    return await this.passwordStep.isVisible();
  }

  public async isEmailRateLimitMessageVisible(): Promise<boolean> {
    return await this.emailRateLimitMessage.isVisible();
  }

  public async isInvalidEmailMessageVisible(): Promise<boolean> {
    return await this.invalidEmailMessage.isVisible();
  }

  public async waitForPasswordStepLoaded(): Promise<void> {
    await expect(this.passwordStep).toBeVisible();
  }

  public async inputPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  public async clickSignInButton(): Promise<void> {
    await this.signInButton.click();
  }

  public async isSkipTwoFactorStepVisible(): Promise<boolean> {
    return await this.noRequireTwoFactorStep.isVisible();
  }

  public async isPasswordRateLimitMessageVisible(): Promise<boolean> {
    return await this.passwordRateLimitMessage.isVisible();
  }

  public async isEmptyPasswordMessageVisible(): Promise<boolean> {
    return await this.emptyPasswordMessage.isVisible();
  }

  public async isWrongCredentialMessageVisible(): Promise<boolean> {
    return await this.wrongCredentialMessage.isVisible();
  }

  public async isSetupTwoFactorStepVisible(): Promise<boolean> {
    return await this.setupTwoFactorStep.isVisible();
  }

  public async isRequireTwoFactorStepVisible(): Promise<boolean> {
    return await this.requireTwoFactorStep.isVisible();
  }

  public async clickSkipForXDaysButton(): Promise<void> {
    await this.skipForNowXDaysButton.click();
  }
}
