import { BaseComponent } from '@framework/ui/components/base.component';
import { TextMatcher } from '@framework/utils/text-matcher.util';
import { expect, Locator } from '@playwright/test';

export abstract class BaseFilterPanelComponent extends BaseComponent {
  public static readonly LOCATOR = '.filter-area ';

  private get header(): Locator {
    return this.component.locator('.header');
  }

  private get filterControls(): Locator {
    return this.component.locator('.controls');
  }

  protected getCriterionContainer(label: string): Locator {
    return this.filterControls
      .locator('.filter-control')
      .filter({ hasText: TextMatcher.exactIgnoreCase(label) });
  }

  private get clearAllIconButton(): Locator {
    return this.header.locator('button[aria-label="Clear all"]');
  }

  private get applyButton(): Locator {
    return this.component.locator('.actions').getByRole('button', { name: 'Apply' });
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.applyButton).toBeEnabled();
  }

  public async clearAllFilter(): Promise<void> {
    await this.clearAllIconButton.click();
  }

  public async applyFilter(): Promise<void> {
    await this.applyButton.click();
  }
}
