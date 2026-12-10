import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';
import { CompanyLeftToolbarCommand } from './company-left-toolbar-command';
import { CompanyToolbarLeftComponent } from './company-toolbar-left.component';
import { CompanyToolbarRightComponent } from './company-toolbar-right.component';

export class CompanyToolbarComponent extends BaseComponent {
  public static readonly LOCATOR = '.company-module-toolbar';

  private readonly leftToolbar: CompanyToolbarLeftComponent;

  private readonly rightToolbar: CompanyToolbarRightComponent;

  constructor(component: Locator) {
    super(component);

    this.leftToolbar = new CompanyToolbarLeftComponent(
      this.component.locator(CompanyToolbarLeftComponent.LOCATOR),
    );

    this.rightToolbar = new CompanyToolbarRightComponent(
      this.component.locator(CompanyToolbarRightComponent.LOCATOR),
    );
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.rightToolbar.waitUntilLoaded();
  }

  public async openNewNonMemberCompanyPanel(): Promise<void> {
    await this.leftToolbar.clickNewButton();
  }

  public async waitUntilCommandBarVisible(): Promise<void> {
    await this.leftToolbar.waitUntilCommandBarVisible();
  }

  public async hasCommandButton(button: CompanyLeftToolbarCommand): Promise<boolean> {
    return await this.leftToolbar.hasCommandButton(button.iconName);
  }

  public async executeLeftCommand(button: CompanyLeftToolbarCommand): Promise<void> {
    await this.leftToolbar.clickCommandButtonByIconName(button.iconName);
  }

  public async openOverflowMenu(): Promise<void> {
    await this.leftToolbar.openOverflowMenu();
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

  public async searchCompany(keyword: string): Promise<void> {
    await this.rightToolbar.searchCompany(keyword);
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

  public async openHandleRequestsDialog(): Promise<void> {
    await this.rightToolbar.openHandleRequestsDialog();
  }

  public async openConnectionRequestsPanel(): Promise<void> {
    await this.rightToolbar.openConnectionRequestsPanel();
  }
}
