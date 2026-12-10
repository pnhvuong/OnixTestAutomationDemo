import { AuthenticatedPage } from '@onix-work/pages/base/authenticated.page';
import { AppRoutes } from '@onix-work/routes/app-routes';
import { Locator } from '@playwright/test';

export class SystemMessagePage extends AuthenticatedPage {
  protected override readonly path = AppRoutes.SYSTEM_MESSAGES;

  private get okButton(): Locator {
    return this.page.locator('#btnContinue');
  }

  public async dismiss(): Promise<void> {
    await this.okButton.click();
  }
}
