import { BaseComponent } from '@framework/ui/components/base.component';
import { SearchBoxComponent } from '@shared/components/common/search-box.component';
import { expect, Locator } from '@playwright/test';

export class CompanyControlCategoriesPanelComponent extends BaseComponent {
  public static readonly LOCATOR = '.multiple-selection-panel.read-only';

  private get searchBox(): SearchBoxComponent {
    return new SearchBoxComponent(this.component.locator('.ms-SearchBox'), {
      input: 'input[role="searchbox"]',
      clearButton: "button[aria-label='Clear text']",
    });
  }

  private get list(): Locator {
    return this.component.getByRole('list');
  }

  private getControlCategoryItem(controlCategory: string): Locator {
    return this.list.getByRole('listitem').filter({
      hasText: controlCategory,
    });
  }

  private get closeButton(): Locator {
    return this.component.locator('.multiple-selection-header-panel .close-button');
  }

  public async waitUntilOpened(): Promise<void> {
    await this.waitUntilDisplayed();

    await expect(this.closeButton).toBeEnabled();
  }

  public async isControlCategorySelected(controlCategory: string): Promise<boolean> {
    await this.searchBox.search(controlCategory);

    const item = this.getControlCategoryItem(controlCategory);

    await expect(item).toHaveCount(1);

    return item.locator('input[type="checkbox"]').isChecked();
  }

  public async close(): Promise<void> {
    await this.closeButton.click();
    await this.waitUntilHidden();
  }
}
