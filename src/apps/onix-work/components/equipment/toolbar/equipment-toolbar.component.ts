import { BaseComponent } from '@framework/ui/components/base.component';
import { LayoutMode } from '@onix-work/models/layout/layout-mode';
import { Locator } from '@playwright/test';
import { EquipmentLeftToolbarCommand } from './equipment-left-toolbar-command';
import { EquipmentToolbarLeftComponent } from './equipment-toolbar-left.component';
import { EquipmentToolbarRightComponent } from './equipment-toolbar-right.component';

export class EquipmentToolbarComponent extends BaseComponent {
  public static readonly LOCATOR = '.equipment-page-header .tool-bar';

  private readonly leftToolbar: EquipmentToolbarLeftComponent;

  private readonly rightToolbar: EquipmentToolbarRightComponent;

  constructor(component: Locator) {
    super(component);

    this.leftToolbar = new EquipmentToolbarLeftComponent(
      this.component.locator(EquipmentToolbarLeftComponent.LOCATOR),
    );

    this.rightToolbar = new EquipmentToolbarRightComponent(
      this.component.locator(EquipmentToolbarRightComponent.LOCATOR),
    );
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();
    await this.leftToolbar.waitUntilLoaded();
    await this.rightToolbar.waitUntilLoaded();
  }

  public async openCreateEquipmentPanel(): Promise<void> {
    await this.leftToolbar.clickNewButton();
  }

  public async waitUntilCommandBarVisible(): Promise<void> {
    await this.leftToolbar.waitUntilCommandBarVisible();
  }

  public async hasCommandButton(button: EquipmentLeftToolbarCommand): Promise<boolean> {
    return await this.leftToolbar.hasCommandButton(button.iconName);
  }

  public async executeLeftCommand(button: EquipmentLeftToolbarCommand): Promise<void> {
    await this.leftToolbar.clickCommandButtonByIconName(button.iconName);
  }

  public async openOverflowMenu(): Promise<void> {
    await this.leftToolbar.openOverflowMenu();
  }

  public async clearSelectedItem(): Promise<void> {
    await this.rightToolbar.clearSelection();
  }

  public async getSelectedViewName(): Promise<string> {
    return this.rightToolbar.getSelectedViewName();
  }

  public async openViewMenu(): Promise<void> {
    await this.rightToolbar.openViewMenu();
  }

  public async closeViewMenu(): Promise<void> {
    await this.rightToolbar.closeViewMenu();
  }

  public async pinSelectedView(): Promise<void> {
    await this.rightToolbar.ensureViewPinned();
  }

  public async searchEquipment(keyword: string): Promise<void> {
    await this.rightToolbar.searchEquipment(keyword);
  }

  public async isFilterPanelOpen(): Promise<boolean> {
    return this.rightToolbar.isFilterPanelOpen();
  }

  public async openFilterPanel(): Promise<void> {
    await this.rightToolbar.openFilterPanel();
  }

  public async closeFilterPanel(): Promise<void> {
    await this.rightToolbar.closeFilterPanel();
  }

  public async openReportMenu(): Promise<void> {
    await this.rightToolbar.openReportMenu();
  }

  public async closeReportMenu(): Promise<void> {
    await this.rightToolbar.closeReportMenu();
  }

  public async getLayoutMode(): Promise<LayoutMode> {
    return await this.rightToolbar.getLayoutMode();
  }

  public async openLayoutMenu(): Promise<void> {
    await this.rightToolbar.openLayoutMenu();
  }

  public async waitForLayoutMode(layoutMode: LayoutMode): Promise<void> {
    await this.rightToolbar.waitForLayoutMode(layoutMode);
  }

  public async closeLayoutMenu(): Promise<void> {
    await this.rightToolbar.closeLayoutMenu();
  }
}
