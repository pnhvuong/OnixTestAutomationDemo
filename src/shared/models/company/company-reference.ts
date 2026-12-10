import { CompanyKey } from './company-key';
import { CompanyType } from './company-type';

export type CompanyReference = {
  key: CompanyKey;
  id: number;
  name: string;
  type: CompanyType;
};
