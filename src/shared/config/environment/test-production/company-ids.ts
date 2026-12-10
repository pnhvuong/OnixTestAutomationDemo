import { COMPANY_KEYS, CompanyKey } from '@shared/models/company/company-key';

export const TEST_PRODUCTION_COMPANY_IDS = {
  [COMPANY_KEYS.SUPPLIER]: 99374,
  [COMPANY_KEYS.SUPPLIER_EXPRESS_1]: 107555,
  [COMPANY_KEYS.OWNER_1]: 99373,
  [COMPANY_KEYS.OWNER_2]: 107514,
  [COMPANY_KEYS.INSPECTOR]: 99375,
  [COMPANY_KEYS.PERFORMANCE_1]: 112124,
} as const satisfies Record<CompanyKey, number>;
