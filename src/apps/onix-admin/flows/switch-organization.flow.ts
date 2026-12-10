import { HeaderComponent } from '@onix-admin/components/header.component';
import { LoadingOverlayComponent } from '@onix-admin/components/loading-overlay.component';
import { OrganizationSwitcherDialogComponent } from '@onix-admin/components/organization-switcher/organization-switcher-dialog.component';
import { AppRoutes } from '@onix-admin/constants/app-routes';
import { Page } from '@playwright/test';
import { BaseSwitchOrganizationFlow } from '@shared/flows/base-switch-organization.flow';

export class SwitchOrganizationFlow extends BaseSwitchOrganizationFlow {
  private readonly header: HeaderComponent;
  private readonly dialog: OrganizationSwitcherDialogComponent;
  private readonly loadingOverlay: LoadingOverlayComponent;

  public constructor(page: Page) {
    super(page);

    this.header = new HeaderComponent(page.locator(HeaderComponent.LOCATOR));

    this.dialog = new OrganizationSwitcherDialogComponent(
      page.locator(OrganizationSwitcherDialogComponent.LOCATOR),
    );

    this.loadingOverlay = new LoadingOverlayComponent(
      page.locator(LoadingOverlayComponent.LOCATOR),
    );
  }

  protected get homePath(): string {
    return AppRoutes.HOME;
  }

  protected get organizationSwitcherDialog(): OrganizationSwitcherDialogComponent {
    return this.dialog;
  }

  protected async isHeaderDisplayed(): Promise<boolean> {
    return this.header.isDisplayed();
  }

  protected async waitForHeaderLoaded(): Promise<void> {
    await this.header.waitUntilLoaded();
  }

  protected async getCurrentOrganizationName(): Promise<string> {
    return this.header.getCurrentOrganizationName();
  }

  protected async openOrganizationSelectionDialog(): Promise<void> {
    await this.header.openOrganizationSelectionDialog();
  }

  protected async waitForLoadingCompleted(): Promise<void> {
    await this.loadingOverlay.waitUntilHidden();
  }
}
