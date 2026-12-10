import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class FooterComponent extends BaseComponent {
  public static readonly LOCATOR = '.main-layout-footer';

  private get version(): Locator {
    return this.component.locator('.system-version');
  }

  public async getVersion(): Promise<string> {
    await expect(this.version).toBeAttached();

    const text = (await this.version.textContent())?.trim();
    const match = text?.match(/^System version\s+(\d+(?:\.\d+)+)$/i);

    if (!match) {
      throw new Error(`[FooterComponent] Invalid application version: '${text}'.`);
    }

    return match[1];
  }
}
