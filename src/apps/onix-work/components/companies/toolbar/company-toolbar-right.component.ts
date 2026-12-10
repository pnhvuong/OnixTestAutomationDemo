import { ARIA_EXPANDED_ATTR, ARIA_PRESSED_ATTR } from '@framework/constants/aria.constant';
import { SearchBoxComponent } from '@shared/components/common/search-box.component';
import { BaseToggleComponent } from '@onix-work/components/layout/modern-page/header/base-toggle.component';
import { expect, Locator } from '@playwright/test';

export class CompanyToolbarRightComponent extends BaseToggleComponent {
  public static readonly LOCATOR = '.company-module-toolbar-right';

  private get viewSelectionButton(): Locator {
    return this.component.locator('.view-action-menu');
  }

  private get selectedViewLabel(): Locator {
    return this.viewSelectionButton.locator('.ms-Button-label');
  }

  private get pinButton(): Locator {
    return this.component.locator(
      'button:has(i[data-icon-name="Pinned"], i[data-icon-name="Pin"])',
    );
  }

  private get searchBox(): SearchBoxComponent {
    return new SearchBoxComponent(this.component.locator(SearchBoxComponent.DEFAULT_LOCATOR));
  }

  private get filterButton(): Locator {
    return this.component.locator('.oa-company-companyToolBar-filterButton');
  }

  private get reportButton(): Locator {
    return this.component.locator('.oa-company-companyToolBar-reportButton');
  }

  private get expressRequestsButton(): Locator {
    return this.component.locator('.express-requests-button');
  }

  private get connectionRequestsButton(): Locator {
    return this.component.locator('.connection-request-button');
  }

  public async waitUntilLoaded(): Promise<void> {
    await expect(this.viewSelectionButton).toBeVisible();

    await expect(this.selectedViewLabel).not.toHaveText('');
  }

  public async getSelectedViewName(): Promise<string> {
    return (await this.selectedViewLabel.innerText()).trim();
  }

  public async openViewMenu(): Promise<void> {
    await this.setToggleState(this.viewSelectionButton, ARIA_EXPANDED_ATTR, true);
  }

  public async closeViewMenu(): Promise<void> {
    await this.setToggleState(this.viewSelectionButton, ARIA_EXPANDED_ATTR, false);
  }

  public async ensureViewPinned(): Promise<void> {
    const isPinned = await this.pinButton.locator('i[data-icon-name="Pinned"]').isVisible();
    if (!isPinned) {
      await this.pinButton.click();
    }
  }

  public async searchCompany(keyword: string): Promise<void> {
    await this.searchBox.search(keyword);
  }

  public async openFilterPanel(): Promise<void> {
    await this.setToggleState(this.filterButton, ARIA_PRESSED_ATTR, true);
  }

  public async closeFilterPanel(): Promise<void> {
    await this.setToggleState(this.filterButton, ARIA_PRESSED_ATTR, false);
  }

  public async openReportMenu(): Promise<void> {
    await this.setToggleState(this.reportButton, ARIA_EXPANDED_ATTR, true);
  }

  public async closeReportMenu(): Promise<void> {
    await this.setToggleState(this.reportButton, ARIA_EXPANDED_ATTR, false);
  }

  public async openHandleRequestsDialog(): Promise<void> {
    await this.expressRequestsButton.click();
  }

  public async openConnectionRequestsPanel(): Promise<void> {
    await this.connectionRequestsButton.click();
  }
}
