import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';

export class ModernDialogComponent extends BaseComponent {
  public static readonly LOCATOR = '[role="alertdialog"] .common-dialog';

  private get title(): Locator {
    return this.component.locator('.ms-Dialog-title');
  }

  private get message(): Locator {
    return this.component.locator('.ms-Dialog-subText');
  }

  private get closeIconButton(): Locator {
    return this.component.getByRole('button', {
      name: 'Close',
      exact: true,
    });
  }

  private get confirmButton(): Locator {
    return this.component.getByRole('button', {
      name: 'Yes',
      exact: true,
    });
  }

  private get cancelButton(): Locator {
    return this.component.getByRole('button', {
      name: 'No',
      exact: true,
    });
  }

  public async getTitle(): Promise<string> {
    return (await this.title.innerText()).trim();
  }

  public async getMessage(): Promise<string> {
    return (await this.message.innerText()).trim();
  }

  public async confirm(): Promise<void> {
    await this.confirmButton.click();
    await this.waitUntilHidden();
  }

  public async cancel(): Promise<void> {
    await this.cancelButton.click();
    await this.waitUntilHidden();
  }

  public async close(): Promise<void> {
    await this.closeIconButton.click();
    await this.waitUntilHidden();
  }
}
