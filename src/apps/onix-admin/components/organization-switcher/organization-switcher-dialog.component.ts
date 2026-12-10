import { Locator } from '@playwright/test';
import { SearchBoxComponent } from '@shared/components/common/search-box.component';
import { BaseOrganizationSwitcherDialogComponent } from '@shared/components/organization-switcher/base-organization-switcher-dialog.component';
import { OrganizationSwitcherTableComponent } from './organization-switcher-table.component';

export class OrganizationSwitcherDialogComponent extends BaseOrganizationSwitcherDialogComponent {
  public static readonly LOCATOR = '.switch-org-dialog-surface';

  protected get searchBox(): SearchBoxComponent {
    return new SearchBoxComponent(this.component.locator('.fui-SearchBox'), {
      input: 'input[type="search"]',
      searchButton: '.custom-search-box-search-icon',
      clearButton: '.fui-SearchBox__dismiss',
    });
  }

  protected get table(): OrganizationSwitcherTableComponent {
    return new OrganizationSwitcherTableComponent(
      this.component.locator('.company-modal__list .table-container'),
    );
  }

  protected get okButton(): Locator {
    return this.component.getByRole('button', {
      name: 'OK',
      exact: true,
    });
  }
}
