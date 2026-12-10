import { CompanyKey } from '@shared/models/company/company-key';
import { LocationKey } from '../location/location-key';
import { AreaKey } from './area-key';

export type AreaReference = {
  key: AreaKey;
  id: number;
  name: string;
  locationKey: LocationKey | null;
  companyKey: CompanyKey;
};
