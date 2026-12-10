import { CompanyReference } from '@shared/models/company/company-reference';
import { CreatedEquipment } from '../created-equipment';

export type EquipmentAccessContext = {
  equipment: CreatedEquipment;
  loggedInCompany: CompanyReference;
};
