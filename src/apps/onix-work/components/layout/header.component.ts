import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class HeaderComponent extends BaseComponent {
  public static readonly LOCATOR = '#menuTopBar';

  private get logoButton(): Locator {
    return this.component.locator('.logoImage');
  }

  private get companyContainer(): Locator {
    return this.component.locator('.change-company-container');
  }

  private get companySwitcherTrigger(): Locator {
    return this.companyContainer.locator('.change-company-div');
  }

  private get companyNameLabel(): Locator {
    return this.companyContainer.locator('.company-name');
  }

  private get activityFeedButton(): Locator {
    return this.component.locator('#btnActivityFeed');
  }

  private get userSettingsButton(): Locator {
    return this.component.locator('#btnShowOrHideUserInfoBox');
  }

  private get accountButton(): Locator {
    return this.component.locator('#btnShowOrHideAccountBox');
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.companySwitcherTrigger).toBeEnabled();
  }

  public async clickLogo(): Promise<void> {
    await this.logoButton.click();
  }

  public async getCurrentOrganizationName(): Promise<string> {
    return (await this.companyNameLabel.textContent())?.trim() ?? '';
  }

  public async openOrganizationSelectionDialog(): Promise<void> {
    await this.companySwitcherTrigger.click();
  }

  public async openActivityPanel(): Promise<void> {
    await this.activityFeedButton.click();
  }

  public async openUserSettingsMenu(): Promise<void> {
    await this.userSettingsButton.click();
  }

  public async openAccountPanel(): Promise<void> {
    await this.accountButton.click();
  }

  public async verifyFullAccessState(): Promise<void> {
    await this.verifyCommonElementsVisible();

    await Promise.all([
      expect(this.activityFeedButton).toBeVisible(),
      expect(this.userSettingsButton).toBeVisible(),
    ]);
  }

  public async verifyNoAccessState(): Promise<void> {
    await this.verifyCommonElementsVisible();

    await Promise.all([
      expect(this.activityFeedButton).toBeHidden(),
      expect(this.userSettingsButton).toBeHidden(),
    ]);
  }

  private async verifyCommonElementsVisible(): Promise<void> {
    await Promise.all([
      expect(this.logoButton).toBeVisible(),
      expect(this.companyContainer).toBeVisible(),
      expect(this.accountButton).toBeVisible(),
    ]);
  }
}
