import { BaseFlow } from '@framework/core/base.flow';
import {
  COMPANY_PICK_VIEW_LABEL,
  getCompanyViewLabel,
} from '@onix-work/components/companies/toolbar/company-view.ui';
import { CompanyViewsPanelComponent } from '@onix-work/components/companies/views/company-views-panel.component';
import { ContextualMenuComponent } from '@onix-work/components/layout/contextual-menu.component';
import { CompanyView } from '@onix-work/constants/company/company-view.enum';
import { CompaniesPage } from '@onix-work/pages/companies.page';
import { expect, test, type Page } from '@playwright/test';

export class CompanyViewFlow extends BaseFlow {
  private readonly companiesPage: CompaniesPage;
  private readonly contextualMenu: ContextualMenuComponent;
  private readonly viewsPanel: CompanyViewsPanelComponent;

  constructor(page: Page) {
    super(page);

    this.companiesPage = new CompaniesPage(page);

    this.contextualMenu = new ContextualMenuComponent(
      page.locator(ContextualMenuComponent.LOCATOR),
    );

    this.viewsPanel = new CompanyViewsPanelComponent(
      page.locator(CompanyViewsPanelComponent.LOCATOR),
    );
  }

  public async ensureView(view: CompanyView): Promise<void> {
    const expectedLabel = getCompanyViewLabel(view);

    await test.step(`Ensure company view: ${expectedLabel}`, async () => {
      const toolbar = this.companiesPage.toolbar;

      const currentView = await toolbar.getSelectedViewName();

      if (currentView === expectedLabel) {
        return;
      }

      await toolbar.openViewMenu();
      await this.contextualMenu.waitUntilDisplayed();

      if (await this.contextualMenu.isItemVisible(expectedLabel)) {
        await this.contextualMenu.selectItem(expectedLabel);
        await this.contextualMenu.waitUntilHidden();
      } else {
        await this.contextualMenu.selectItem(COMPANY_PICK_VIEW_LABEL);
        await this.contextualMenu.waitUntilHidden();

        await this.viewsPanel.waitUntilOpened();
        await this.viewsPanel.selectView(expectedLabel);
        await this.viewsPanel.waitUntilHidden();
      }
      await this.companiesPage.waitForLoadingToFinish();

      await expect.poll(() => toolbar.getSelectedViewName()).toBe(expectedLabel);
    });
  }
}
