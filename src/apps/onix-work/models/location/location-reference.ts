import { CompanyKey } from '@shared/models/company/company-key';
import { LocationKey } from './location-key';

export type LocationReference = {
  key: LocationKey;
  id: number;
  name: string;
  companyKey: CompanyKey;
};
