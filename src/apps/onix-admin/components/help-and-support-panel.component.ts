import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class HelpAndSupportPanelComponent extends BaseComponent {
  public static readonly LOCATOR = '.get-help-and-support-panel .help-menu.open';

  private get versionText(): Locator {
    return this.component.locator('.help-menu-footer .version .text-three-dots');
  }

  public async getVersion(): Promise<string> {
    await expect(this.versionText).toBeVisible();

    const text = (await this.versionText.innerText()).trim();
    const match = text?.match(/(\d+(?:\.\d+)+)$/);

    if (!match) {
      throw new Error(`[HelpAndSupportPanelComponent] Invalid application version: '${text}'.`);
    }

    return match[1];
  }
}
