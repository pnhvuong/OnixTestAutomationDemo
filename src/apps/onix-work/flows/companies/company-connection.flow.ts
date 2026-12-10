import { BaseFlow } from '@framework/core/base.flow';
import { CompanyConnectionDetailsPanelComponent } from '@onix-work/components/companies/connection/company-connection-details-panel.component';
import { parseCompanyConnectionLevel } from '@onix-work/components/companies/connection/company-connection-level.ui';
import { CompanyControlCategoriesPanelComponent } from '@onix-work/components/companies/connection/company-control-categories-panel.component';
import { CompanyConnectionAccess } from '@onix-work/models/company/connection/company-connection-access';
import { CompanyConnectionLevel } from '@onix-work/models/company/connection/company-connection-level';
import {
  ControlCategoryReference,
  getControlCategoryDisplayName,
} from '@onix-work/models/control-category/control-category-reference';
import { CompaniesPage } from '@onix-work/pages/companies.page';
import test, { Page } from '@playwright/test';
import { CompanyReference } from '@shared/models/company/company-reference';
import { CompanyListFlow } from './company-list.flow';

export class CompanyConnectionFlow extends BaseFlow {
  private readonly companiesPage: CompaniesPage;
  private readonly connectionDetailsPanel: CompanyConnectionDetailsPanelComponent;
  private readonly controlCategoriesPanel: CompanyControlCategoriesPanelComponent;

  private readonly companyListFlow: CompanyListFlow;

  constructor(page: Page) {
    super(page);

    this.companiesPage = new CompaniesPage(page);

    this.connectionDetailsPanel = new CompanyConnectionDetailsPanelComponent(
      page.locator(CompanyConnectionDetailsPanelComponent.LOCATOR),
    );

    this.controlCategoriesPanel = new CompanyControlCategoriesPanelComponent(
      page.locator(CompanyControlCategoriesPanelComponent.LOCATOR),
    );

    this.companyListFlow = new CompanyListFlow(page);
  }

  public async getConnectionAccess(
    company: CompanyReference,
    controlCategory: ControlCategoryReference,
  ): Promise<CompanyConnectionAccess> {
    return test.step(`Get connection access to company '${company.name}'`, async () => {
      await this.companyListFlow.findAndOpenCompany(company);

      await this.companiesPage.details.connectionInfo.openConnectionDetails();
      await this.connectionDetailsPanel.waitUntilOpened();

      const accessLevelText = await this.connectionDetailsPanel.getYourAccessLevelText(
        company.name,
      );

      const level = parseCompanyConnectionLevel(accessLevelText);

      if (level !== CompanyConnectionLevel.INSPECTOR) {
        return { level };
      }

      const hasAllControlCategories = await this.connectionDetailsPanel.hasAllControlCategories(
        company.name,
      );

      if (hasAllControlCategories) {
        await this.connectionDetailsPanel.close();

        return {
          level,
          hasControlCategoryAccess: true,
        };
      }

      await this.connectionDetailsPanel.openControlCategories(company.name);

      await this.controlCategoriesPanel.waitUntilOpened();

      const hasControlCategoryAccess = await this.controlCategoriesPanel.isControlCategorySelected(
        getControlCategoryDisplayName(controlCategory),
      );

      await this.controlCategoriesPanel.close();
      await this.connectionDetailsPanel.close();

      return {
        level,
        hasControlCategoryAccess,
      };
    });
  }
}
