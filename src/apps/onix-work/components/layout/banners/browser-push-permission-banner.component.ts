import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';

export class BrowserPushPermissionBannerComponent extends BaseComponent {
  public static readonly LOCATOR = '.browser-push-permission-banner-host';

  private get laterButton(): Locator {
    return this.component.locator('.browser-push-permission-banner__later');
  }

  public async dismiss(): Promise<void> {
    await this.laterButton.click();
  }
}
