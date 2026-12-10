import { BrowserPushPermissionBannerComponent } from '@onix-work/components/layout/banners/browser-push-permission-banner.component';
import { WhatsNewBannerComponent } from '@onix-work/components/layout/banners/whats-new-banner.component';
import { Page } from '@playwright/test';

export class UiInterruptionHandler {
  private constructor() {}

  public static async register(page: Page): Promise<void> {
    await Promise.all([
      this.registerBrowserPushPermissionBanner(page),
      this.registerWhatsNewBanner(page),
    ]);
  }

  private static async registerBrowserPushPermissionBanner(page: Page): Promise<void> {
    const locator = page.locator(BrowserPushPermissionBannerComponent.LOCATOR);

    const banner = new BrowserPushPermissionBannerComponent(locator);

    await page.addLocatorHandler(locator, async () => {
      await banner.dismiss();
    });
  }

  private static async registerWhatsNewBanner(page: Page): Promise<void> {
    const locator = page.locator(WhatsNewBannerComponent.LOCATOR);

    const banner = new WhatsNewBannerComponent(locator);

    await page.addLocatorHandler(locator, async () => {
      await banner.dismiss();
    });
  }
}
