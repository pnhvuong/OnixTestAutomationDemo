import { ARIA_EXPANDED_ATTR } from '@framework/constants/aria.constant';
import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class SidebarNavigationComponent extends BaseComponent {
  public static readonly LOCATOR = '.left-layout';

  private get toggleButton(): Locator {
    return this.component.locator('button.hamburger-toggle');
  }

  private get navigation(): Locator {
    return this.component.getByRole('navigation');
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.toggleButton).toBeVisible();
    await expect(this.navigation).toBeAttached();
  }

  public async selectMenu(menuName: string): Promise<void> {
    await this.expand();

    await this.navigation
      .getByRole('button', {
        name: menuName,
        exact: true,
      })
      .click();
  }

  private async expand(): Promise<void> {
    if (await this.isExpanded()) {
      return;
    }

    await this.toggleButton.click();

    await expect(this.toggleButton).toHaveAttribute(ARIA_EXPANDED_ATTR, 'true');
  }

  private async collapse(): Promise<void> {
    if (!(await this.isExpanded())) {
      return;
    }

    await this.toggleButton.click();

    await expect(this.toggleButton).toHaveAttribute(ARIA_EXPANDED_ATTR, 'false');
  }

  private async isExpanded(): Promise<boolean> {
    return (await this.toggleButton.getAttribute(ARIA_EXPANDED_ATTR)) === 'true';
  }
}
