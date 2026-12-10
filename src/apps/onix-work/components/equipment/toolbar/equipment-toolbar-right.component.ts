import { ARIA_EXPANDED_ATTR, ARIA_PRESSED_ATTR } from '@framework/constants/aria.constant';
import { FluentIconName } from '@framework/constants/fluent-icon.constant';
import { SearchBoxComponent } from '@shared/components/common/search-box.component';
import { BaseToggleComponent } from '@onix-work/components/layout/modern-page/header/base-toggle.component';
import { LayoutMode } from '@onix-work/models/layout/layout-mode';
import { expect, Locator } from '@playwright/test';
import { getEquipmentLayoutModeByIcon } from './equipment-layout.ui';

export class EquipmentToolbarRightComponent extends BaseToggleComponent {
  public static readonly LOCATOR = '.tool-bar-right';

  private get clearSelectedItemsButton(): Locator {
    return this.component.locator('.oa-equipment-equipmentList-toolbar-selectedItem-button');
  }

  private get viewSelectionButton(): Locator {
    return this.component.locator('.view-name-button');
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
    return this.component.locator('.oa-equipment-equipmentList-toolbar-filter-button');
  }

  private get reportButton(): Locator {
    return this.component.locator('button:has(i[data-icon-name="ReportDocument"])');
  }

  private get layoutButton(): Locator {
    return this.component.getByRole('button', {
      name: 'Layout',
      exact: true,
    });
  }

  private get layoutIcon(): Locator {
    return this.layoutButton.locator(
      'i[data-icon-name="Table"], ' + 'i[data-icon-name="ColumnRightTwoThirds"]',
    );
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.viewSelectionButton).toBeEnabled();
  }

  public async clearSelection(): Promise<void> {
    await this.clickWhenVisible(this.clearSelectedItemsButton);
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

  public async searchEquipment(keyword: string): Promise<void> {
    await this.searchBox.search(keyword);
  }

  public async isFilterPanelOpen(): Promise<boolean> {
    return (await this.filterButton.getAttribute(ARIA_PRESSED_ATTR)) === 'true';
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

  public async getLayoutMode(): Promise<LayoutMode> {
    const iconName = await this.layoutIcon.getAttribute('data-icon-name');

    if (!iconName) {
      throw new Error('Unable to determine current equipment layout');
    }

    return getEquipmentLayoutModeByIcon(iconName as FluentIconName);
  }

  public async waitForLayoutMode(layoutMode: LayoutMode): Promise<void> {
    await expect.poll(() => this.getLayoutMode()).toBe(layoutMode);
  }

  public async openLayoutMenu(): Promise<void> {
    await this.setToggleState(this.layoutButton, ARIA_EXPANDED_ATTR, true);
  }

  public async closeLayoutMenu(): Promise<void> {
    await this.setToggleState(this.layoutButton, ARIA_EXPANDED_ATTR, false);
  }
}
