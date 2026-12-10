import { CompanyDetailsComponent } from '@onix-work/components/companies/details/company-details.component';
import { CompanyToolbarComponent } from '@onix-work/components/companies/toolbar/company-toolbar.component';
import { CompanyListComponent } from '@onix-work/components/companies/list/company-list.component';
import { AppRoutes } from '@onix-work/routes/app-routes';
import { Page } from '@playwright/test';
import { AuthorizedPage } from './base/authorized.page';

export class CompaniesPage extends AuthorizedPage {
  protected override readonly path = AppRoutes.COMPANIES;

  public readonly toolbar: CompanyToolbarComponent;
  public readonly list: CompanyListComponent;
  public readonly details: CompanyDetailsComponent;

  constructor(page: Page) {
    super(page);

    this.toolbar = new CompanyToolbarComponent(page.locator(CompanyToolbarComponent.LOCATOR));

    this.list = new CompanyListComponent(page.locator(CompanyListComponent.LOCATOR));

    this.details = new CompanyDetailsComponent(page.locator(CompanyDetailsComponent.LOCATOR));
  }

  public async open(): Promise<void> {
    await this.navigateTo(this.path);

    await this.toolbar.waitUntilLoaded();
    await this.list.waitUntilLoaded();
  }
}
