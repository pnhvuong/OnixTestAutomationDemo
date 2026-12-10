import { BaseComponent } from '@framework/ui/components/base.component';
import { TextMatcher } from '@framework/utils/text-matcher.util';
import { expect, Locator } from '@playwright/test';

export class ContextualMenuComponent extends BaseComponent {
  public static readonly LOCATOR = '.ms-ContextualMenu.is-open';

  private getItem(label: string): Locator {
    return this.component.getByRole('menuitem', {
      name: TextMatcher.exactIgnoreCase(label),
    });
  }

  public async isItemVisible(label: string): Promise<boolean> {
    return this.getItem(label).isVisible();
  }

  public async selectItem(label: string): Promise<void> {
    const item = this.getItem(label);

    await expect(item, `Contextual menu item '${label}' should be visible`).toBeVisible();

    await item.click();
  }
}
