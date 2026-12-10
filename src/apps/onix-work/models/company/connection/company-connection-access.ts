import { CompanyConnectionLevel } from './company-connection-level';

export type CompanyConnectionAccess = {
  level: CompanyConnectionLevel;
  hasControlCategoryAccess?: boolean;
};
