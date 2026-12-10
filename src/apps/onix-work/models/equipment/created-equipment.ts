import { CompanyReference } from '@shared/models/company/company-reference';
import { AreaReference } from '../area/area-reference';
import { ControlCategoryReference } from '../control-category/control-category-reference';
import { LocationReference } from '../location/location-reference';
import { ProductReference } from '../product/product-reference';

export type CreatedEquipment = {
  apiId: number;
  globalId: string;

  equipmentIdentifier: string;

  owner: CompanyReference;
  supplier: CompanyReference;

  location?: LocationReference;
  area?: AreaReference;

  product?: ProductReference;
  controlCategory: ControlCategoryReference;
};
