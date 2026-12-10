import { HeaderComponent } from '@onix-work/components/layout/header.component';
import { LoadingComponent } from '@onix-work/components/layout/loading.component';
import { OrganizationSwitcherDialogComponent } from '@onix-work/components/layout/organization-switcher/organization-switcher-dialog.component';
import { AppRoutes } from '@onix-work/routes/app-routes';
import { Page, test } from '@playwright/test';
import { BaseSwitchOrganizationFlow } from '@shared/flows/base-switch-organization.flow';
import { CompanyReference } from '@shared/models/company/company-reference';

export class SwitchOrganizationFlow extends BaseSwitchOrganizationFlow {
  private readonly header: HeaderComponent;
  private readonly dialog: OrganizationSwitcherDialogComponent;
  private readonly loading: LoadingComponent;

  public constructor(page: Page) {
    super(page);

    this.header = new HeaderComponent(page.locator(HeaderComponent.LOCATOR));

    this.dialog = new OrganizationSwitcherDialogComponent(
      page.locator(OrganizationSwitcherDialogComponent.LOCATOR),
    );

    this.loading = new LoadingComponent(page.locator(LoadingComponent.LOCATOR));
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
    await this.loading.waitUntilHidden();
  }

  public async refreshCurrentOrganization(company: CompanyReference): Promise<void> {
    const organizationName = company.name;

    await test.step(`Refresh current organization '${organizationName}'`, async () => {
      await this.ensureOrganizationSwitcherAvailable();
      await this.switchToOrganization(organizationName);
    });
  }
}
