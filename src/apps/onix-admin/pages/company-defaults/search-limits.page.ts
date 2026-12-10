import { DialogComponent } from '@onix-admin/components/dialog.component';
import { AppRoutes } from '@onix-admin/constants/app-routes';
import { AuthorizedPage } from '@onix-admin/pages/base/authorized.page';
import { expect, Locator, Page } from '@playwright/test';

export class SearchLimitsPage extends AuthorizedPage {
  protected override readonly path = AppRoutes.SEARCH_LIMITS;

  public readonly unsavedChangesDialog: DialogComponent;

  constructor(page: Page) {
    super(page);

    this.unsavedChangesDialog = new DialogComponent(
      page.locator(DialogComponent.LOCATOR).filter({
        has: page.getByText('Save changes before leaving?', {
          exact: true,
        }),
      }),
    );
  }

  private get content(): Locator {
    return this.page.locator('.main-content.search-limits-page');
  }

  private get searchLimitInput(): Locator {
    return this.content.locator('input[name="searchLimit"]');
  }

  private get validationMessage(): Locator {
    return this.content.getByRole('alert');
  }

  private get saveButton(): Locator {
    return this.content.getByRole('button', {
      name: 'Save',
      exact: true,
    });
  }

  public async open(): Promise<void> {
    await this.navigateTo(this.path);
  }

  public async waitUntilLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(this.path);

    await expect(this.content.locator('.search-limits-content')).toHaveAttribute(
      'aria-busy',
      'false',
    );
    await expect(this.searchLimitInput).toBeVisible();
  }

  public async setSearchLimit(value: string): Promise<void> {
    await this.searchLimitInput.fill(value);
  }

  public async getSearchLimit(): Promise<string> {
    return await this.searchLimitInput.inputValue();
  }

  public async expectSearchLimit(value: string): Promise<void> {
    await expect(this.searchLimitInput).toHaveValue(value);
  }

  public async expectValidationMessage(message: string): Promise<void> {
    await expect(this.validationMessage).toHaveText(message);
  }

  public async save(): Promise<void> {
    await this.saveButton.click();
  }
}
