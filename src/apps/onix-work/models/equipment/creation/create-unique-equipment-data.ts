import { AreaReference } from '@onix-work/models/area/area-reference';
import { ControlCategoryReference } from '@onix-work/models/control-category/control-category-reference';
import { LocationReference } from '@onix-work/models/location/location-reference';
import { ProductReference } from '@onix-work/models/product/product-reference';
import { CompanyReference } from '@shared/models/company/company-reference';
import { EquipmentActiveStatus } from '../equipment-active-status';

export type CreateUniqueEquipmentData = {
  importId?: string;

  serialNumber?: string;
  batchNo?: string;

  ownerEquipmentId?: string;

  supplier: CompanyReference;

  producer?: string;
  dealer?: string;

  owner: CompanyReference;
  location?: LocationReference;
  area?: AreaReference;

  placement?: string;

  activeStatusId?: EquipmentActiveStatus;

  product?: ProductReference;
  controlCategory: ControlCategoryReference;

  wll?: string;
  swl?: string;
  type?: string;
  model?: string;
  producedAccTo?: string;
  producedYear?: string;
  keyword?: string;
  certificate?: string;
  certifiedBy?: string;
  certificateDate?: string;
  certificateExpiry?: string;
  comment?: string;
};
