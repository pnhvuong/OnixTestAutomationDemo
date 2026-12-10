import { BaseFlow } from '@framework/core/base.flow';
import { CompanyView } from '@onix-work/constants/company/company-view.enum';
import { CompaniesPage } from '@onix-work/pages/companies.page';
import { test, type Page } from '@playwright/test';
import type { CompanyReference } from '@shared/models/company/company-reference';
import { CompanyViewFlow } from './company-view.flow';

export class CompanyListFlow extends BaseFlow {
  private readonly companiesPage: CompaniesPage;
  private readonly companyViewFlow: CompanyViewFlow;

  constructor(page: Page) {
    super(page);

    this.companiesPage = new CompaniesPage(page);
    this.companyViewFlow = new CompanyViewFlow(page);
  }

  public async findAndOpenCompany(
    company: CompanyReference,
    options?: {
      view?: CompanyView;
    },
  ): Promise<void> {
    await test.step(`Find and ipen company '${company.name}'`, async () => {
      const view = options?.view ?? CompanyView.ALL_ACTIVE_NON_MEMBER_AND_CONNECTED_MEMBER;

      await this.companiesPage.open();
      await this.companyViewFlow.ensureView(view);

      await this.companiesPage.toolbar.searchCompany(company.name);
      await this.companiesPage.waitForLoadingToFinish();

      await this.companiesPage.list.selectCompany(company.name);
      await this.companiesPage.details.waitUntilLoaded(company.name);
    });
  }
}
