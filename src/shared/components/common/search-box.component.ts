import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';

export interface SearchBoxLocators {
  input: string;
  searchButton?: string;
  clearButton?: string;
}

const DEFAULT_SEARCH_BOX_LOCATORS: SearchBoxLocators = {
  input: 'input',
  searchButton: '.btn-search',
  clearButton: '.btn-clear-text',
};

export class SearchBoxComponent extends BaseComponent {
  public static readonly DEFAULT_LOCATOR = '.custom-search-box-wrapper';

  private readonly locators: SearchBoxLocators;

  constructor(container: Locator, options?: Partial<SearchBoxLocators>) {
    super(container);

    this.locators = {
      ...DEFAULT_SEARCH_BOX_LOCATORS,
      ...options,
    };
  }

  private get input() {
    return this.component.locator(this.locators.input);
  }

  private get searchButton() {
    if (!this.locators.searchButton) {
      throw new Error('[SearchBoxComponent] This search box does not support search button.');
    }

    return this.component.locator(this.locators.searchButton);
  }

  private get clearButton() {
    if (!this.locators.clearButton) {
      throw new Error('[SearchBoxComponent] This search box does not support Clear button.');
    }

    return this.component.locator(this.locators.clearButton);
  }

  public async enterSearchText(text: string): Promise<void> {
    await this.input.fill(text);
  }

  public async getSearchText(): Promise<string> {
    return this.input.inputValue();
  }

  public async clickSearchButton(): Promise<void> {
    await this.searchButton.click();
  }

  public async clearSearchInput(): Promise<void> {
    if (this.locators.clearButton) {
      const isClearBtnVisible = await this.clearButton.isVisible().catch(() => false);
      if (isClearBtnVisible) {
        await this.clearButton.click();
        return;
      }
    }

    await this.input.clear();
  }

  public async search(keyword: string): Promise<void> {
    await this.enterSearchText(keyword);

    if (this.locators.searchButton) {
      await this.clickSearchButton();
    }
  }
}
