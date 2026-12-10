import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';
import { CompanyConnectionInfoComponent } from './company-connection-info.component';

export class CompanyDetailsComponent extends BaseComponent {
  public static readonly LOCATOR = '.company-split-content .company-detail-wrapper';

  public readonly connectionInfo: CompanyConnectionInfoComponent;

  constructor(component: Locator) {
    super(component);

    this.connectionInfo = new CompanyConnectionInfoComponent(
      this.component.locator(CompanyConnectionInfoComponent.LOCATOR),
    );
  }

  private get companyName(): Locator {
    return this.component.locator('.company-profile-about .info-container__title .ms-TooltipHost');
  }

  public async waitUntilLoaded(companyName: string): Promise<void> {
    await expect(this.companyName).toBeVisible();

    await expect
      .poll(async () => {
        return (await this.companyName.innerText()).trim();
      })
      .toBe(companyName);
  }
}
