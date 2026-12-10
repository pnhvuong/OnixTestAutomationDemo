import { BaseComponent } from '@framework/ui/components/base.component';
import { expect } from '@playwright/test';

export class MainNavigationComponent extends BaseComponent {
  public static readonly LOCATOR = '.onix-nav-bar';

  private get navigationItems() {
    return this.component.locator('a.nav-item');
  }

  public async isDisplayed(): Promise<boolean> {
    return this.navigationItems.first().isVisible();
  }

  public async waitUntilLoaded(): Promise<void> {
    await expect(this.navigationItems.first()).toBeVisible();
  }
}
