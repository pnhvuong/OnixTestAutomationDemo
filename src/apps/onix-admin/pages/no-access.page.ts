import { AppRoutes } from '@onix-admin/constants/app-routes';
import { expect } from '@playwright/test';
import { AuthenticatedPage } from './base/authenticated.page';

export class NoAccessPage extends AuthenticatedPage {
  protected override readonly path = AppRoutes.NO_ACCESS;

  public async waitUntilLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(this.path);
    await this.header.waitUntilLoaded();
  }
}
