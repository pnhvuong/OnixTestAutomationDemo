import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class CompanyListComponent extends BaseComponent {
  public static readonly LOCATOR = '#company-split-resizable-panel';

  private get companyNames(): Locator {
    return this.component.locator('.oa-company-companyPanel-content-companyName');
  }

  private getCompanyRow(companyName: string): Locator {
    return this.component.locator('.ms-DetailsList-contentWrapper [role="row"]').filter({
      hasText: companyName,
    });
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();

    await expect(this.companyNames.first()).toBeVisible();
  }

  public async selectCompany(companyName: string): Promise<void> {
    const row = this.getCompanyRow(companyName);

    await expect(row).toBeVisible();

    await row.click();
  }
}
