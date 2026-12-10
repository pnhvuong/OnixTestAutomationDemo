import { Locator } from '@playwright/test';
import { BaseOrganizationSwitcherTableComponent } from '@shared/components/organization-switcher/base-organization-switcher-table.component';

const COLUMN_INDEX = {
  description: 0,
  type: 1,
  role: 2,
  accessStatus: 3,
} as const;

type ColumnKey = keyof typeof COLUMN_INDEX;

export class OrganizationSwitcherTableComponent extends BaseOrganizationSwitcherTableComponent {
  protected get rows(): Locator {
    return this.component.locator('.fui-TableBody [role="row"].table-item-row');
  }

  protected get descriptionColumnKey(): string {
    return 'description';
  }

  protected override getCellLocator(row: Locator, columnKey: string): Locator {
    if (!(columnKey in COLUMN_INDEX)) {
      throw new Error(`Unsupported column: ${columnKey}`);
    }

    const index = COLUMN_INDEX[columnKey as ColumnKey];

    return row.locator(`.table-cell-${index}`);
  }
}
