import { AppRoutes } from '@onix-work/routes/app-routes';
import { expect, Locator } from '@playwright/test';
import { AuthorizedPage } from './base/authorized.page';

export class HomePage extends AuthorizedPage {
  protected override readonly path = AppRoutes.HOME;

  private get welcomeText(): Locator {
    return this.page.locator('.home-header h2');
  }

  public async open(): Promise<void> {
    await super.navigateTo(this.path);
  }

  public async waitUntilLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(this.path);
    await expect(this.welcomeText).toBeVisible();
  }
}
