import { BaseComponent } from '@framework/ui/components/base.component';
import { SearchBoxComponent } from '@shared/components/common/search-box.component';
import { expect, Locator } from '@playwright/test';
import { BaseOrganizationSwitcherTableComponent } from './base-organization-switcher-table.component';

export abstract class BaseOrganizationSwitcherDialogComponent extends BaseComponent {
  protected abstract get searchBox(): SearchBoxComponent;

  protected abstract get table(): BaseOrganizationSwitcherTableComponent;

  protected abstract get okButton(): Locator;

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();
    await this.searchBox.waitUntilDisplayed();
    await this.table.waitUntilDisplayed();
  }

  public async searchOrganization(name: string): Promise<void> {
    await this.searchBox.search(name);
  }

  public async selectOrganization(name: string): Promise<void> {
    await this.table.selectByDescription(name);
  }

  public async waitUntilConfirmEnabled(): Promise<void> {
    await expect(this.okButton).toBeEnabled();
  }

  public async confirm(): Promise<void> {
    await this.okButton.click();
  }
}
