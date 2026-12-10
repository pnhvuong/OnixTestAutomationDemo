import { EquipmentDetailsPanelComponent } from '@onix-work/components/equipment/details/equipment-details-panel.component';
import { EquipmentDetailsComponent } from '@onix-work/components/equipment/details/equipment-details.component';
import { EquipmentFilterComponent } from '@onix-work/components/equipment/filter/equipment-filter.component';
import { EquipmentSplitListComponent } from '@onix-work/components/equipment/list/equipment-split-list.component';
import { EquipmentTableListStatusBarComponent } from '@onix-work/components/equipment/list/equipment-table-list-status-bar.component';
import { EquipmentTableListComponent } from '@onix-work/components/equipment/list/equipment-table-list.component';
import { EquipmentToolbarComponent } from '@onix-work/components/equipment/toolbar/equipment-toolbar.component';
import { LAYOUT_MODES, LayoutMode } from '@onix-work/models/layout/layout-mode';
import { AppRoutes } from '@onix-work/routes/app-routes';
import { Page } from '@playwright/test';
import { AuthorizedPage } from './base/authorized.page';

export class EquipmentPage extends AuthorizedPage {
  protected override readonly path = AppRoutes.EQUIPMENT;

  public readonly toolbar: EquipmentToolbarComponent;
  public readonly filter: EquipmentFilterComponent;
  public readonly tableList: EquipmentTableListComponent;
  public readonly tableListStatusBar: EquipmentTableListStatusBarComponent;
  public readonly splitList: EquipmentSplitListComponent;
  public readonly tableDetailsPanel: EquipmentDetailsPanelComponent;
  public readonly splitDetails: EquipmentDetailsComponent;

  constructor(page: Page) {
    super(page);

    this.toolbar = new EquipmentToolbarComponent(
      this.page.locator(EquipmentToolbarComponent.LOCATOR),
    );

    this.filter = new EquipmentFilterComponent(page.locator(EquipmentFilterComponent.LOCATOR));

    this.tableList = new EquipmentTableListComponent(
      page.locator(EquipmentTableListComponent.LOCATOR),
    );

    this.tableListStatusBar = new EquipmentTableListStatusBarComponent(
      page.locator(EquipmentTableListStatusBarComponent.LOCATOR),
    );

    this.splitList = new EquipmentSplitListComponent(
      page.locator(EquipmentSplitListComponent.LOCATOR),
    );

    this.tableDetailsPanel = new EquipmentDetailsPanelComponent(
      page.locator(EquipmentDetailsPanelComponent.LOCATOR),
    );

    this.splitDetails = new EquipmentDetailsComponent(
      page.locator('.split-view-container .equipment-detail-container'),
    );
  }

  public async open(): Promise<void> {
    await super.navigateTo(this.path);
    await this.toolbar.waitUntilLoaded();
    await this.waitForLoadingToFinish();
  }

  public async isFilterPanelOpen(): Promise<boolean> {
    return this.toolbar.isFilterPanelOpen();
  }

  public async openFilterPanel(): Promise<void> {
    await this.toolbar.openFilterPanel();
  }

  public async getCurrentLayoutMode(): Promise<LayoutMode> {
    return this.toolbar.getLayoutMode();
  }

  public async openLayoutMenu(): Promise<void> {
    await this.toolbar.openLayoutMenu();
  }

  public async waitForLayoutMode(mode: LayoutMode): Promise<void> {
    await this.toolbar.waitForLayoutMode(mode);

    switch (mode) {
      case LAYOUT_MODES.TABLE:
        await this.tableList.waitUntilDisplayed();
        return;

      case LAYOUT_MODES.SPLIT:
        await this.splitList.waitUntilDisplayed();
        return;

      default:
        throw new Error(`Unsupported Equipment layout mode: '${mode}'.`);
    }
  }

  public async getActiveDetails(): Promise<EquipmentDetailsComponent> {
    if (await this.tableDetailsPanel.isDisplayed()) {
      return this.tableDetailsPanel.details;
    }

    if (await this.splitDetails.isDisplayed()) {
      return this.splitDetails;
    }

    throw new Error('No Equipment Details is currently displayed.');
  }
}
