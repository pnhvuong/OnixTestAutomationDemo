import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class SecondaryNavigationComponent extends BaseComponent {
  public static readonly LOCATOR = '.secondary-menu-panel';

  private get navigation(): Locator {
    return this.component.getByRole('navigation');
  }

  private getMenuItem(menuName: string): Locator {
    return this.navigation.getByRole('button', {
      name: menuName,
      exact: true,
    });
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.navigation).toBeVisible();
  }

  public async selectMenu(menuName: string): Promise<void> {
    await this.getMenuItem(menuName).click();
  }
}
