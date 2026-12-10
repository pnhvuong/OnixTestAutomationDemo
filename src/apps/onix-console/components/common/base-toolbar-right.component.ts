import { ARIA_PRESSED_ATTR } from '@framework/constants/aria.constant';
import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';
import { SearchBoxComponent } from '@shared/components/common/search-box.component';

export abstract class BaseToolbarRightComponent extends BaseComponent {
  protected get searchBox(): SearchBoxComponent {
    return new SearchBoxComponent(this.component.locator('.fui-SearchBox'), {
      input: 'input',
      searchButton: '.fui-SearchBox__contentBefore [role="button"]',
    });
  }

  protected get filterButton(): Locator {
    return this.component.locator('.filter-button');
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.filterButton).toBeEnabled();
  }

  public async openFilerPanel(): Promise<void> {
    if (await this.isFilterButtonPressed()) {
      return;
    }
    await this.filterButton.click();
  }

  private async isFilterButtonPressed(): Promise<boolean> {
    return (await this.filterButton.getAttribute(ARIA_PRESSED_ATTR)) === 'true';
  }
}
