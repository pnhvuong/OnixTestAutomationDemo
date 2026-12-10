import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';

export class WhatsNewBannerComponent extends BaseComponent {
  public static readonly LOCATOR = '.whats-new-banner';

  private get gotItButton(): Locator {
    return this.component.getByRole('button', { name: 'Got it' });
  }

  public async dismiss(): Promise<void> {
    await this.gotItButton.click();
  }
}
