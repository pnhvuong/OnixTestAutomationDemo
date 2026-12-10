import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class NavigationComponent extends BaseComponent {
  public static readonly LOCATOR = '.home-left-menu [role="navigation"]';

  private get shopMenu(): Locator {
    return this.getMenu('Shop');
  }

  private get cartMenu(): Locator {
    return this.getMenu('Cart');
  }

  private get myOrdersMenu(): Locator {
    return this.getMenu('My orders');
  }

  private getMenu(name: string): Locator {
    return this.component.getByRole('button', {
      name,
      exact: true,
    });
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.shopMenu).toBeVisible();
  }

  public async hasOrderingMenus(): Promise<boolean> {
    return (await this.cartMenu.isVisible()) && (await this.myOrdersMenu.isVisible());
  }

  public async verifyOrderingMenusVisible(): Promise<void> {
    await expect(this.cartMenu).toBeVisible();
    await expect(this.myOrdersMenu).toBeVisible();
  }

  public async verifyOrderingMenusHidden(): Promise<void> {
    await expect(this.cartMenu).toBeHidden();
    await expect(this.myOrdersMenu).toBeHidden();
  }
}
