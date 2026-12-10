import { Locator } from '@playwright/test';
import { BaseOrganizationSwitcherTableComponent } from '@shared/components/organization-switcher/base-organization-switcher-table.component';

const ORGANIZATION_COLUMN_KEY = {
  DESCRIPTION: 'companyName',
} as const;

export class OrganizationSwitcherTableComponent extends BaseOrganizationSwitcherTableComponent {
  protected get rows(): Locator {
    return this.component.locator('[data-automationid="DetailsRow"]');
  }

  protected get descriptionColumnKey(): string {
    return ORGANIZATION_COLUMN_KEY.DESCRIPTION;
  }
}
