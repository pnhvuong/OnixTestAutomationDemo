import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';
import { EquipmentDetailsCommandBarComponent } from './equipment-details-command-bar.component';
import { EquipmentDetailsRelatedItemsComponent } from './equipment-details-related-items.component';
import { EquipmentDetailsSectionsComponent } from './sections/equipment-details-sections.component';

export class EquipmentDetailsComponent extends BaseComponent {
  public static readonly LOCATOR = '.equipment-detail-container';

  public readonly commandBar: EquipmentDetailsCommandBarComponent;

  public readonly relatedItems: EquipmentDetailsRelatedItemsComponent;

  public readonly sections: EquipmentDetailsSectionsComponent;

  constructor(component: Locator) {
    super(component);

    this.commandBar = new EquipmentDetailsCommandBarComponent(
      this.component.locator(EquipmentDetailsCommandBarComponent.LOCATOR),
    );

    this.relatedItems = new EquipmentDetailsRelatedItemsComponent(
      this.component.locator(EquipmentDetailsRelatedItemsComponent.LOCATOR),
    );

    this.sections = new EquipmentDetailsSectionsComponent(
      this.component.locator(EquipmentDetailsSectionsComponent.LOCATOR),
    );
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.commandBar.waitUntilDisplayed();
    await this.relatedItems.waitUntilDisplayed();
    await this.sections.waitUntilDisplayed();
  }
}
