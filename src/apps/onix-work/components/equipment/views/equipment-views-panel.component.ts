import { BaseComponent } from '@framework/ui/components/base.component';
import { SearchBoxComponent } from '@shared/components/common/search-box.component';
import { expect, Locator } from '@playwright/test';

export class EquipmentViewsPanelComponent extends BaseComponent {
  public static readonly LOCATOR = 'view-more-views-panel';

  private get searchBox(): SearchBoxComponent {
    return new SearchBoxComponent(this.component.locator('.ms-SearchBox'), {
      input: 'input[role="searchbox"]',
      clearButton: '.ms-SearchBox-clearButton button',
    });
  }

  private get closeButton(): Locator {
    return this.component.locator('.pwsb-panel-header .close-button');
  }

  private getViewButton(viewLabel: string): Locator {
    return this.component.getByRole('button', {
      name: viewLabel,
      exact: true,
    });
  }

  public async waitUntilOpened(): Promise<void> {
    await this.waitUntilDisplayed();

    await expect(this.closeButton).toBeEnabled();
  }

  public async selectView(viewLabel: string): Promise<void> {
    await this.searchBox.search(viewLabel);

    const viewButton = this.getViewButton(viewLabel);

    await expect(viewButton).toHaveCount(1);

    await viewButton.click();
  }

  public async close(): Promise<void> {
    await this.closeButton.click();
    await this.waitUntilHidden();
  }
}
