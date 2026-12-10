import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class DialogComponent extends BaseComponent {
  public static readonly LOCATOR = '[role="dialog"]:has(.common-base-dialog)';

  private get title(): Locator {
    return this.component.locator('.header-title');
  }

  private get message(): Locator {
    return this.component.locator('.dialog-content');
  }

  private get actions(): Locator {
    return this.component.locator('.dialog-actions');
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.title).toBeVisible();
  }

  public async expectTitle(title: string): Promise<void> {
    await expect(this.title).toHaveText(title);
  }

  public async expectMessage(message: string): Promise<void> {
    await expect(this.message).toHaveText(message);
  }

  public async clickAction(actionName: string): Promise<void> {
    await this.actions
      .getByRole('button', {
        name: actionName,
        exact: true,
      })
      .click();
  }
}
