import { ToggleAttribute } from '@framework/constants/aria.constant';
import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';

export abstract class BaseToggleComponent extends BaseComponent {
  protected async getToggleState(control: Locator, attribute: ToggleAttribute): Promise<boolean> {
    return (await control.getAttribute(attribute)) === 'true';
  }

  protected async setToggleState(
    control: Locator,
    attribute: ToggleAttribute,
    open: boolean,
  ): Promise<void> {
    if ((await this.getToggleState(control, attribute)) !== open) {
      await control.click();
    }
  }
}
