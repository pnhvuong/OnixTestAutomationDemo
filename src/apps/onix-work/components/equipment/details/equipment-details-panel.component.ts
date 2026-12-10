import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';
import { EquipmentDetailsComponent } from './equipment-details.component';

export class EquipmentDetailsPanelComponent extends BaseComponent {
  public static readonly LOCATOR = '.edit-single-equipment';

  public readonly details: EquipmentDetailsComponent;

  constructor(component: Locator) {
    super(component);

    this.details = new EquipmentDetailsComponent(
      this.component.locator(EquipmentDetailsComponent.LOCATOR),
    );
  }

  private get headerPanel(): Locator {
    return this.component.locator('.header-panel');
  }

  private get refreshIconButton(): Locator {
    return this.headerPanel.locator('.oa-equipment-detail-refresh-button');
  }

  private get closeIconButton(): Locator {
    return this.headerPanel.locator('.onix-close-button');
  }

  public async waitUntilOpened(): Promise<void> {
    await this.waitUntilDisplayed();
    await this.details.waitUntilLoaded();
  }

  public async close(): Promise<void> {
    await this.closeIconButton.click();
    await this.waitUntilHidden();
  }

  public async refresh(): Promise<void> {
    await this.refreshIconButton.click();
    await this.details.waitUntilLoaded();
  }
}
