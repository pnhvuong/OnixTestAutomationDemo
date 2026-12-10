import { BaseTableComponent } from '@framework/ui/components/base-table.component';
import { expect, Locator } from '@playwright/test';

export abstract class BaseConsoleTableComponent extends BaseTableComponent {
  protected override get rows(): Locator {
    return this.component.locator('.fui-TableBody [role="row"]');
  }

  protected get emptyState(): Locator {
    return this.component.locator('.empty-table .no-data-message');
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.rows.first().or(this.emptyState).first()).toBeVisible();
  }

  public async waitUntilRowCount(count: number): Promise<void> {
    await expect(this.rows).toHaveCount(count);
  }

  protected getCell(row: Locator, column: number): Locator {
    return row.locator(`[role="cell"].table-cell-${column}`);
  }

  protected async getCellText(row: Locator, column: number): Promise<string> {
    return (await this.getCell(row, column).innerText()).trim();
  }
}
