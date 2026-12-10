import { BaseComponent } from '@framework/ui/components/base.component';
import { TextMatcher } from '@framework/utils/text-matcher.util';
import { expect, Locator } from '@playwright/test';

export abstract class BaseTableComponent extends BaseComponent {
  protected abstract get rows(): Locator;

  protected getCellLocator(row: Locator, columnKey: string): Locator {
    return row.locator(`[data-automation-key="${columnKey}"]`);
  }

  public async selectRowByColumnValue(
    columnKey: string,
    value: string,
    timeout = 15_000,
  ): Promise<void> {
    const expectedValue = value.trim();
    let matchingRows: Locator[] = [];

    await expect
      .poll(
        async () => {
          matchingRows = await this.findRowsByColumnValue(columnKey, expectedValue);

          return matchingRows.length;
        },
        {
          timeout,
          message: `Waiting for one row with '${columnKey}' equal to '${expectedValue}'.`,
        },
      )
      .toBe(1);

    matchingRows = await this.findRowsByColumnValue(columnKey, expectedValue);

    expect(
      matchingRows.length,
      `Expected exactly one row with '${columnKey}' equal to '${expectedValue}' before clicking.`,
    ).toBe(1);

    await matchingRows[0].click({ timeout });
  }

  private async findRowsByColumnValue(columnKey: string, value: string): Promise<Locator[]> {
    const matchingRows: Locator[] = [];
    const rowCount = await this.rows.count();
    const expectedValue = value.trim();

    for (let index = 0; index < rowCount; index++) {
      const row = this.rows.nth(index);
      const cell = this.getCellLocator(row, columnKey);
      const actualValue = (await cell.innerText()).trim();

      if (TextMatcher.equalsIgnoreCase(actualValue, expectedValue)) {
        matchingRows.push(row);
      }
    }

    return matchingRows;
  }
}
