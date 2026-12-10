import { Environment } from '@framework/config/environment/environment.enum';
import { runtimeConfig } from '@framework/config/runtime.config';
import { BETA_COMPANY_IDS } from '@shared/config/environment/beta/company-ids';
import { TEST_PRODUCTION_COMPANY_IDS } from '@shared/config/environment/test-production/company-ids';

import { COMPANY_KEYS, type CompanyKey } from '../models/company/company-key';
import type { CompanyReference } from '../models/company/company-reference';
import { COMPANY_TYPES } from '../models/company/company-type';

type CompanyDefinition = Pick<CompanyReference, 'name' | 'type'>;

const COMPANY_DEFINITIONS = {
  [COMPANY_KEYS.SUPPLIER]: {
    name: 'Automation - Supplier',
    type: COMPANY_TYPES.MEMBER,
  },

  [COMPANY_KEYS.SUPPLIER_EXPRESS_1]: {
    name: 'Automation - Supplier Express 1',
    type: COMPANY_TYPES.NON_MEMBER,
  },

  [COMPANY_KEYS.OWNER_1]: {
    name: 'Automation - Equipment Owner 1',
    type: COMPANY_TYPES.MEMBER,
  },

  [COMPANY_KEYS.OWNER_2]: {
    name: 'Automation - Equipment Owner 2',
    type: COMPANY_TYPES.MEMBER,
  },

  [COMPANY_KEYS.INSPECTOR]: {
    name: 'Automation - Inspector',
    type: COMPANY_TYPES.MEMBER,
  },

  [COMPANY_KEYS.PERFORMANCE_1]: {
    name: 'Automation - Performance 1',
    type: COMPANY_TYPES.MEMBER,
  },
} satisfies Record<CompanyKey, CompanyDefinition>;

const COMPANY_IDS_BY_ENVIRONMENT = {
  [Environment.BETA]: BETA_COMPANY_IDS,
  [Environment.TEST]: TEST_PRODUCTION_COMPANY_IDS,
  [Environment.PRODUCTION]: TEST_PRODUCTION_COMPANY_IDS,
} satisfies Record<Environment, Record<CompanyKey, number>>;

function resolveCompany(key: CompanyKey): CompanyReference {
  return {
    key,
    id: COMPANY_IDS_BY_ENVIRONMENT[runtimeConfig.environment][key],
    ...COMPANY_DEFINITIONS[key],
  };
}

export const COMPANIES = Object.fromEntries(
  Object.keys(COMPANY_DEFINITIONS).map((key) => [key, resolveCompany(key as CompanyKey)]),
) as Record<CompanyKey, CompanyReference>;
