import { BaseFlow } from '@framework/core/base.flow';
import { TextMatcher } from '@framework/utils/text-matcher.util';
import { expect, test } from '@playwright/test';
import { BaseOrganizationSwitcherDialogComponent } from '@shared/components/organization-switcher/base-organization-switcher-dialog.component';
import { CompanyReference } from '@shared/models/company/company-reference';

export abstract class BaseSwitchOrganizationFlow extends BaseFlow {
  protected abstract get homePath(): string;

  protected abstract get organizationSwitcherDialog(): BaseOrganizationSwitcherDialogComponent;

  protected abstract isHeaderDisplayed(): Promise<boolean>;

  protected abstract waitForHeaderLoaded(): Promise<void>;

  protected abstract getCurrentOrganizationName(): Promise<string>;

  protected abstract openOrganizationSelectionDialog(): Promise<void>;

  protected abstract waitForLoadingCompleted(): Promise<void>;

  public async ensureCurrentOrganization(company: CompanyReference): Promise<void> {
    const organizationName = company.name;

    await test.step(`Ensure current organization is '${organizationName}'`, async () => {
      await this.ensureOrganizationSwitcherAvailable();

      const currentOrganizationName = await this.getCurrentOrganizationName();

      if (TextMatcher.equalsIgnoreCase(currentOrganizationName, organizationName)) {
        return;
      }

      await this.switchToOrganization(organizationName);
    });
  }

  protected async ensureOrganizationSwitcherAvailable(): Promise<void> {
    if (!(await this.isHeaderDisplayed())) {
      await this.page.goto(this.homePath, {
        waitUntil: 'domcontentloaded',
      });
    }

    await this.waitForHeaderLoaded();
    await this.waitForLoadingCompleted();
  }

  protected async switchToOrganization(organizationName: string): Promise<void> {
    await test.step(`Switch organization to '${organizationName}'`, async () => {
      await this.openOrganizationSelectionDialog();

      const dialog = this.organizationSwitcherDialog;

      await dialog.waitUntilLoaded();

      await dialog.searchOrganization(organizationName);
      await this.waitForLoadingCompleted();
      await dialog.waitUntilConfirmEnabled();

      await dialog.selectOrganization(organizationName);
      await dialog.confirm();

      await this.waitForLoadingCompleted();
      await this.waitForCurrentOrganization(organizationName);
    });
  }

  private async waitForCurrentOrganization(organizationName: string): Promise<void> {
    const expected = organizationName.trim();

    await expect
      .poll(() => this.getCurrentOrganizationName(), {
        timeout: 10_000,
        message: `Current organization name on header did not match '${expected}'`,
      })
      .toMatch(TextMatcher.exactIgnoreCase(expected));
  }
}
