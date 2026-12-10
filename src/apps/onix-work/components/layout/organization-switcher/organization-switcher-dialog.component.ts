import { Locator } from '@playwright/test';
import { SearchBoxComponent } from '@shared/components/common/search-box.component';
import { BaseOrganizationSwitcherDialogComponent } from '@shared/components/organization-switcher/base-organization-switcher-dialog.component';
import { OrganizationSwitcherTableComponent } from './organization-switcher-table.component';

export class OrganizationSwitcherDialogComponent extends BaseOrganizationSwitcherDialogComponent {
  public static readonly LOCATOR = '.change-company-dialog-container';

  protected get searchBox(): SearchBoxComponent {
    return new SearchBoxComponent(this.component.locator(SearchBoxComponent.DEFAULT_LOCATOR));
  }

  protected get table(): OrganizationSwitcherTableComponent {
    return new OrganizationSwitcherTableComponent(
      this.component.locator('.company-content-body .onix-table-container'),
    );
  }

  protected get okButton(): Locator {
    return this.component.locator('.company-footer .ms-Button--primary');
  }
}
