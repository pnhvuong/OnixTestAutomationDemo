import { COMPANY_KEYS, CompanyKey } from '@shared/models/company/company-key';

export const BETA_COMPANY_IDS = {
  [COMPANY_KEYS.SUPPLIER]: 89689,
  [COMPANY_KEYS.SUPPLIER_EXPRESS_1]: 89705,
  [COMPANY_KEYS.OWNER_1]: 89688,
  [COMPANY_KEYS.OWNER_2]: 89708,
  [COMPANY_KEYS.INSPECTOR]: 89690,
  [COMPANY_KEYS.PERFORMANCE_1]: 89913,
} as const satisfies Record<CompanyKey, number>;
