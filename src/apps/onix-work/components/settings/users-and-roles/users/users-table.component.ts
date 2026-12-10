import { BaseTableComponent } from '@framework/ui/components/base-table.component';
import { Locator } from '@playwright/test';

export const USER_TABLE_COLUMNS = {
  NAME: 'column-1',
  EMAIL: 'column-2',
  MOBILE: 'column-10',
  TYPE: 'column-4',
  ROLE: 'column-3',
  LICENSE: 'column-5',
  LOCATION: 'column-8',
  DEPARTMENT: 'column-9',
  LAST_LOGIN: 'column-6',
  ACCOUNT_STATUS: 'column-7',
} as const;

export type UserTableColumn = (typeof USER_TABLE_COLUMNS)[keyof typeof USER_TABLE_COLUMNS];

export class UsersTableComponent extends BaseTableComponent {
  public static readonly LOCATOR = '#company-users-table-scroll';

  protected get rows(): Locator {
    return this.component.locator('tbody.tbody-list > tr.row-body');
  }

  protected override getCellLocator(row: Locator, columnKey: string): Locator {
    return row.locator(`td.${columnKey}`);
  }

  private get noSearchResultsState(): Locator {
    return this.component.locator('tbody.tbody-empty');
  }

  private get noFilterResultsState(): Locator {
    return this.component.locator('tbody.tbody-empty-without-search');
  }

  public async isNoSearchResultsDisplayed(): Promise<boolean> {
    return await this.noSearchResultsState.isVisible();
  }

  public async isNoFilterResultsDisplayed(): Promise<boolean> {
    return this.noFilterResultsState.isVisible();
  }

  public async getLastLogin(email: string): Promise<string | null> {
    return this.getUserCellText(email, USER_TABLE_COLUMNS.LAST_LOGIN);
  }

  public async scrollToUserLastLogin(email: string): Promise<void> {
    const row = this.findUserRowByEmail(email);
    const cell = this.getCellLocator(row, USER_TABLE_COLUMNS.LAST_LOGIN);

    await cell.scrollIntoViewIfNeeded();
  }

  public async openUserDetailsByEmail(email: string): Promise<void> {
    const row = this.findUserRowByEmail(email);

    await this.getUserNameCell(row).click();
  }

  private async getUserCellText(email: string, column: UserTableColumn): Promise<string | null> {
    const row = this.findUserRowByEmail(email);
    const cell = this.getCellLocator(row, column);

    return (await cell.innerText()).trim();
  }

  private findUserRowByEmail(email: string): Locator {
    return this.rows.filter({
      hasText: email,
    });
  }

  private getUserNameCell(row: Locator): Locator {
    return this.getCellLocator(row, USER_TABLE_COLUMNS.NAME).locator('.three-dots-content');
  }
}
