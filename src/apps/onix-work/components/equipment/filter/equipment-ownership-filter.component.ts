import { BaseComponent } from '@framework/ui/components/base.component';
import { Locator } from '@playwright/test';

export class EquipmentOwnershipFilterComponent extends BaseComponent {
  public static readonly LOCATOR = '.new-ownership-field';

  private get companyField(): Locator {
    return this.component.locator('.oa-equipment-filter-ownerShip-6-company-txtField input');
  }

  private get locationField(): Locator {
    return this.component.locator('.oa-equipment-filter-ownerShip-6-location-txtField input');
  }

  private get areaField(): Locator {
    return this.component.locator('.oa-equipment-filter-ownerShip-6-area-txtField input');
  }

  private get contactField(): Locator {
    return this.component.locator('.oa-equipment-filter-ownerShip-6-contact-txtField input');
  }

  private get projectField(): Locator {
    return this.component.locator('.oa-equipment-filter-ownerShip-6-project-txtField input');
  }

  private get equipmentGroupField(): Locator {
    return this.component.locator('.oa-equipment-filter-ownerShip-6-equipmentGroup-txtField input');
  }

  public async openCompanySelection(): Promise<void> {
    await this.companyField.click();
  }

  public async openLocationSelection(): Promise<void> {
    await this.locationField.click();
  }

  public async openAreaSelection(): Promise<void> {
    await this.areaField.click();
  }

  public async openContactSelection(): Promise<void> {
    await this.contactField.click();
  }

  public async openProjectSelection(): Promise<void> {
    await this.projectField.click();
  }

  public async openEquipmentGroupSelection(): Promise<void> {
    await this.equipmentGroupField.click();
  }

  public async isLocationEnabled(): Promise<boolean> {
    return this.locationField.isEnabled();
  }

  public async isAreaEnabled(): Promise<boolean> {
    return this.areaField.isEnabled();
  }

  public async isContactEnabled(): Promise<boolean> {
    return this.contactField.isEnabled();
  }

  public async isProjectEnabled(): Promise<boolean> {
    return this.projectField.isEnabled();
  }

  public async isEquipmentGroupEnabled(): Promise<boolean> {
    return this.equipmentGroupField.isEnabled();
  }
}
