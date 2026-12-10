import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class HeaderComponent extends BaseComponent {
  public static readonly LOCATOR = '.header';

  private get logoButton(): Locator {
    return this.component.locator('.onix-logo a');
  }

  private get companyContainer(): Locator {
    return this.component.locator('.company-div');
  }

  private get companyNameLabel(): Locator {
    return this.companyContainer.locator('.company-span');
  }

  private get translateButton(): Locator {
    return this.component.locator('button.translate-button');
  }

  private get helpAndSupportButton(): Locator {
    return this.component.locator('#btn-help');
  }

  private get accountButton(): Locator {
    return this.component.locator('#btnShowOrHideAccountBox');
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.companyContainer).toBeEnabled();
  }

  public async clickLogo(): Promise<void> {
    await this.logoButton.click();
  }

  public async getCurrentOrganizationName(): Promise<string> {
    return (await this.companyNameLabel.textContent())?.trim() ?? '';
  }

  public async openOrganizationSelectionDialog(): Promise<void> {
    await this.companyContainer.click();
  }

  public async openLanguageSelectionPanel(): Promise<void> {
    await this.translateButton.click();
  }

  public async openHelpAndSupportPanel(): Promise<void> {
    await this.helpAndSupportButton.click();
  }

  public async openAccountPanel(): Promise<void> {
    await this.accountButton.click();
  }
}
