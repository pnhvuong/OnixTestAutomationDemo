import { BaseFlow } from '@framework/core/base.flow';
import { HeaderComponent } from '@onix-admin/components/header.component';
import { HelpAndSupportPanelComponent } from '@onix-admin/components/help-and-support-panel.component';
import { Page, test } from '@playwright/test';

export class HelpAndSupportFlow extends BaseFlow {
  private readonly header: HeaderComponent;
  private readonly helpAndSupportPanel: HelpAndSupportPanelComponent;

  public constructor(page: Page) {
    super(page);

    this.header = new HeaderComponent(page.locator(HeaderComponent.LOCATOR));

    this.helpAndSupportPanel = new HelpAndSupportPanelComponent(
      page.locator(HelpAndSupportPanelComponent.LOCATOR),
    );
  }

  public async getApplicationVersion(): Promise<string> {
    return await test.step('Get application version from Help & Support', async () => {
      await this.header.openHelpAndSupportPanel();
      await this.helpAndSupportPanel.waitUntilDisplayed();

      return this.helpAndSupportPanel.getVersion();
    });
  }
}
