import { BaseComponent } from '@framework/ui/components/base.component';
import { TextMatcher } from '@framework/utils/text-matcher.util';
import { expect, Locator } from '@playwright/test';

export class LegacyDialogComponent extends BaseComponent {
  public static readonly LOCATOR = '#messageBox';

  private get closeIconButton(): Locator {
    return this.component.locator('.close-button');
  }

  private get title(): Locator {
    return this.component.locator('.title');
  }

  private get message(): Locator {
    return this.component.locator('.message p');
  }

  private get buttons(): Locator {
    return this.component.locator('.bottom .button');
  }

  public async getTitle(): Promise<string> {
    return (await this.title.innerText()).trim();
  }

  public async getMessage(): Promise<string> {
    return (await this.message.innerText()).trim();
  }

  public async confirm(): Promise<void> {
    await this.clickButton('Yes');
    await this.waitUntilClosed();
  }

  public async cancel(): Promise<void> {
    await this.clickButton('No');
    await this.waitUntilClosed();
  }

  public async acknowledge(): Promise<void> {
    await this.clickButton('OK');
    await this.waitUntilClosed();
  }

  public async close(): Promise<void> {
    await this.closeIconButton.click();
    await this.waitUntilClosed();
  }

  private async clickButton(buttonName: string): Promise<void> {
    await this.buttons
      .filter({
        hasText: TextMatcher.exactIgnoreCase(buttonName),
      })
      .click();
  }

  private async waitUntilClosed(): Promise<void> {
    await expect(this.component).toBeHidden();
  }
}
