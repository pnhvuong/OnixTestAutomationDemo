import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';
import { EquipmentDetailsProjectsSectionComponent } from './equipment-details-projects-section.component';

export class EquipmentDetailsSectionsComponent extends BaseComponent {
  public static readonly LOCATOR = '.content-sections';

  public readonly projects: EquipmentDetailsProjectsSectionComponent;

  constructor(component: Locator) {
    super(component);

    this.projects = new EquipmentDetailsProjectsSectionComponent(
      this.component.locator(EquipmentDetailsProjectsSectionComponent.LOCATOR),
    );
  }
}
