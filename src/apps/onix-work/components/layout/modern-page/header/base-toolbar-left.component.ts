import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';

export abstract class BaseToolbarLeftComponent extends BaseComponent {
  protected abstract get commandBar(): Locator;

  public async waitUntilCommandBarVisible(): Promise<void> {
    await this.commandBar.waitFor({ state: 'visible' });
  }

  public async hasCommandButton(iconName: string): Promise<boolean> {
    return await this.commandBar.locator(`button:has(i[data-icon-name="${iconName}"])`).isVisible();
  }

  public async clickCommandButtonByIconName(iconName: string): Promise<void> {
    await this.commandBar.locator(`button:has(i[data-icon-name="${iconName}"])`).click();
  }
}
