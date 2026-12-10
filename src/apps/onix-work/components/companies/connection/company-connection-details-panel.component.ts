import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';
import { isAllControlCategories } from './company-control-category-access.ui';

export class CompanyConnectionDetailsPanelComponent extends BaseComponent {
  public static readonly LOCATOR = '.connection-details-panel';

  private get closeButton(): Locator {
    return this.component.locator('.pwsb-panel-header .close-button');
  }

  private get connectionContent(): Locator {
    return this.component.locator('.connection-content-container');
  }

  private getYourAccessSection(companyName: string): Locator {
    return this.connectionContent.locator('.connection-content').filter({
      hasText: `Your access to data of ${companyName}`,
    });
  }

  private getActiveAccessLevel(section: Locator): Locator {
    return section.locator('.access-level-item.active');
  }

  private getControlCategoryButton(section: Locator): Locator {
    return this.getActiveAccessLevel(section).locator('.li-selected-control button');
  }

  public async waitUntilOpened(): Promise<void> {
    await this.waitUntilDisplayed();

    await expect(this.closeButton).toBeEnabled();
  }

  public async getYourAccessLevelText(companyName: string): Promise<string> {
    const section = this.getYourAccessSection(companyName);

    await expect(section).toBeVisible();

    const activeLevel = this.getActiveAccessLevel(section);

    await expect(activeLevel).toBeVisible();

    return (await activeLevel.locator(':scope > span').innerText()).trim();
  }

  public async hasAllControlCategories(companyName: string): Promise<boolean> {
    const section = this.getYourAccessSection(companyName);

    const button = this.getControlCategoryButton(section);

    await expect(button).toBeVisible();

    return isAllControlCategories(await button.innerText());
  }

  public async openControlCategories(companyName: string): Promise<void> {
    const section = this.getYourAccessSection(companyName);

    const button = this.getControlCategoryButton(section);

    await expect(button).toBeVisible();

    await button.click();
  }

  public async close(): Promise<void> {
    await this.closeButton.click();
    await this.waitUntilHidden();
  }
}
