import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class SettingsNavigationComponent extends BaseComponent {
  public static readonly LOCATOR = '#companySetting .left-navigation';

  private getMenu(menuIdentifier: string): Locator {
    return this.component.locator(
      `ul.group-content li[id="${menuIdentifier}"],li[class="${menuIdentifier}"]`,
    );
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();

    const firstMenu = this.component.locator('ul.group-content li').first();
    await expect(firstMenu).toHaveClass(/\bactive\b/);
  }

  public async clickMenu(menuIdentifier: string): Promise<void> {
    const menu = this.getMenu(menuIdentifier);

    if (await this.hasCssClass(menu, 'active')) {
      return;
    }

    await menu.scrollIntoViewIfNeeded();
    await this.clickWhenVisible(menu);
  }
}
