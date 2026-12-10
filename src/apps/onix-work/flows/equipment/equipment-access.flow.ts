import { BaseFlow } from '@framework/core/base.flow';
import { CompanyConnectionLevel } from '@onix-work/models/company/connection/company-connection-level';
import { EquipmentAccessContext } from '@onix-work/models/equipment/access/equipment-access-context';
import { Page, test } from '@playwright/test';
import { CompanyConnectionFlow } from '../companies/company-connection.flow';

export class EquipmentAccessFlow extends BaseFlow {
  private readonly companyConnectionFlow: CompanyConnectionFlow;

  constructor(page: Page) {
    super(page);

    this.companyConnectionFlow = new CompanyConnectionFlow(page);
  }

  public async canManageEquipment(context: EquipmentAccessContext): Promise<boolean> {
    return test.step(`Determine manage access for equipment '${context.equipment.equipmentIdentifier}'`, async () => {
      const { equipment, loggedInCompany } = context;

      if (
        equipment.owner.key === loggedInCompany.key ||
        equipment.supplier.key === loggedInCompany.key
      ) {
        return true;
      }

      const connection = await this.companyConnectionFlow.getConnectionAccess(
        equipment.owner,
        equipment.controlCategory,
      );

      if (connection.level !== CompanyConnectionLevel.INSPECTOR) {
        return false;
      }

      return connection.hasControlCategoryAccess === true;
    });
  }
}
