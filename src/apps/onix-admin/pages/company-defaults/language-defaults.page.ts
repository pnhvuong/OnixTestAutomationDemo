import { AppRoutes } from '@onix-admin/constants/app-routes';
import { expect, Locator } from '@playwright/test';
import { AuthorizedPage } from '../base/authorized.page';

export class LanguageDefaultsPage extends AuthorizedPage {
  protected override readonly path = AppRoutes.LANGUAGE_DEFAULTS;

  private get content(): Locator {
    return this.page.locator('.main-content.language-defaults-page');
  }

  private get companyLanguageSelector(): Locator {
    return this.content.getByRole('combobox', {
      name: 'Company language',
      exact: true,
    });
  }

  private get defaultFormLanguageSelector(): Locator {
    return this.content.getByRole('combobox', {
      name: 'Default form language',
      exact: true,
    });
  }

  public async waitUntilLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(this.path);

    await expect(this.companyLanguageSelector).toBeVisible();
    await expect(this.defaultFormLanguageSelector).toBeVisible();
  }
}
