import { BaseComponent } from '@framework/ui/components/base.component';
import { TextMatcher } from '@framework/utils/text-matcher.util';
import { expect, Locator } from '@playwright/test';

export type DropdownMatchMode = 'exact' | 'contains';

export class CustomDropdownComponent extends BaseComponent {
  private get selectedValueInput(): Locator {
    return this.component.locator('input[type="text"]');
  }

  private get menu(): Locator {
    return this.component.locator('.dropdown-menu');
  }

  private get options(): Locator {
    return this.menu.locator('li');
  }

  public async getCurrentValue(): Promise<string> {
    return (await this.selectedValueInput.inputValue()).trim();
  }

  public async selectOption(
    value: string,
    matchMode: DropdownMatchMode = 'exact',
  ): Promise<boolean> {
    const currentValue = await this.getCurrentValue();

    if (this.matches(currentValue, value, matchMode)) {
      return false;
    }

    await this.component.click();
    await expect(this.menu).toBeVisible();

    const option =
      matchMode === 'exact'
        ? this.options.filter({
            hasText: TextMatcher.exactIgnoreCase(value),
          })
        : this.options.filter({
            hasText: value,
          });

    try {
      await expect(option).toBeVisible();
    } catch (error) {
      const availableOptions = (await this.options.allInnerTexts())
        .map((text) => text.trim())
        .filter(Boolean);

      throw new Error(
        `Dropdown option '${value}' was not found. ` +
          `Available options: ${availableOptions.join(', ') || '(none)'}.`,
        { cause: error },
      );
    }

    await option.first().click();
    await expect(this.menu).toBeHidden();

    return true;
  }

  private matches(
    currentValue: string,
    expectedValue: string,
    matchMode: DropdownMatchMode,
  ): boolean {
    if (matchMode === 'exact') {
      return TextMatcher.equalsIgnoreCase(currentValue, expectedValue);
    }

    return currentValue.toLocaleLowerCase().includes(expectedValue.trim().toLocaleLowerCase());
  }
}
