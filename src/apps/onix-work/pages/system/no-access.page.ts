import { AuthenticatedPage } from '@onix-work/pages/base/authenticated.page';
import { AppRoutes } from '@onix-work/routes/app-routes';
import { expect } from '@playwright/test';

export class NoAccessPage extends AuthenticatedPage {
  protected override readonly path = AppRoutes.NO_ACCESS;

  public async waitUntilLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(this.path);
    await expect(this.page).toHaveTitle('No Access');
  }
}
