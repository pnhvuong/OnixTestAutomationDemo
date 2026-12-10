import { BaseComponent } from '@framework/ui/components/base.component';
import { TextMatcher } from '@framework/utils/text-matcher.util';
import { SearchBoxComponent } from '@shared/components/common/search-box.component';
import { expect, Locator } from '@playwright/test';

export class FilterFieldsPanelComponent extends BaseComponent {
  public static readonly LOCATOR = '.select-field-panel';

  private get closeIconButton(): Locator {
    return this.component.locator('.onix-close-button');
  }

  private get searchBox(): SearchBoxComponent {
    return new SearchBoxComponent(this.component.locator('.ms-SearchBox'), {
      input: 'input[role="searchbox"]',
      clearButton: "button[aria-label='Clear text']",
    });
  }

  private get noDataMessage(): Locator {
    return this.component.locator('.no-data-wrapper');
  }

  private get fieldItems(): Locator {
    return this.component.locator('.field-item-button');
  }

  public async waitUntilOpened(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.closeIconButton).toBeEnabled();
  }

  public async close(): Promise<void> {
    await this.closeIconButton.click();
    await this.waitUntilHidden();
  }

  public async search(fieldName: string): Promise<void> {
    await this.searchBox.enterSearchText(fieldName);
  }

  public async isNoDataMessageVisible(): Promise<boolean> {
    return await this.noDataMessage.isVisible();
  }

  public async selectFieldByName(fieldName: string): Promise<void> {
    await this.search(fieldName);

    const field = this.getFieldItemByName(fieldName);

    await expect(field, `Filter field '${fieldName}' was not found.`).toBeVisible();

    await field.click();
  }

  public async getVisibleFieldNames(): Promise<string[]> {
    return (await this.fieldItems.allInnerTexts()).map((name) => name.trim()).filter(Boolean);
  }

  public async isFieldVisible(fieldName: string): Promise<boolean> {
    return this.getFieldItemByName(fieldName).isVisible();
  }

  private getFieldItemByName(fieldName: string): Locator {
    return this.component.getByRole('button', {
      name: TextMatcher.exactIgnoreCase(fieldName),
    });
  }
}
