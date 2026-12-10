import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';

export class CompanyConnectionInfoComponent extends BaseComponent {
  public static readonly LOCATOR = '.connection-info';

  private get viewConnectionDetailsButton(): Locator {
    return this.component.getByRole('button', {
      name: 'View connection details',
      exact: true,
    });
  }

  public async openConnectionDetails(): Promise<void> {
    await this.viewConnectionDetailsButton.click();
  }
}
