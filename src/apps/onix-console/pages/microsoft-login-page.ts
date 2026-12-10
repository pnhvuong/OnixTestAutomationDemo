import { BasePage } from '@framework/ui/pages/base.page';
import { Locator } from '@playwright/test';

export class MicrosoftLoginPage extends BasePage {
  private get emailInput(): Locator {
    return this.page.locator('input[name="loginfmt"]');
  }

  private get passwordInput(): Locator {
    return this.page.locator('input[name="passwd"]');
  }

  private get submitButton(): Locator {
    return this.page.locator('#idSIButton9');
  }

  private get dontShowAgainCheckbox(): Locator {
    return this.page.locator('#KmsiCheckboxField');
  }

  public async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.submitButton.click();

    await this.passwordInput.fill(password);
    await this.submitButton.click();

    await this.dontShowAgainCheckbox.check();
    await this.submitButton.click();
  }
}
