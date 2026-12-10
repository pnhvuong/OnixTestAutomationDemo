import { Locator } from '@playwright/test';
import { BaseComponent } from '@framework/ui/components/base.component';

export class OfflineDialogComponent extends BaseComponent {
  public static readonly LOCATOR = '#offlineWarningModal';

  private get title(): Locator {
    return this.component.locator('#offlineWarningModalLabel');
  }

  private get description(): Locator {
    return this.component.locator('.modal-body');
  }

  private get okButton(): Locator {
    return this.component.locator('.modal-footer button');
  }

  public async getTitle(): Promise<string> {
    return await this.title.innerText();
  }

  public async getDescription(): Promise<string> {
    return await this.description.innerText();
  }

  public async dismiss(): Promise<void> {
    await this.okButton.click();
  }
}
