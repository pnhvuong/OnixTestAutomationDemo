import { Environment } from '@framework/config/environment/environment.enum';
import { runtimeConfig } from '@framework/config/runtime.config';

import { BETA_AREA_IDS } from '@onix-work/config/environment/beta/area-ids';
import { TEST_PRODUCTION_AREA_IDS } from '@onix-work/config/environment/test-production/area-ids';

import { COMPANY_KEYS } from '@shared/models/company/company-key';

import { AREA_KEYS, type AreaKey } from '../models/area/area-key';
import type { AreaReference } from '../models/area/area-reference';
import { LOCATION_KEYS } from '../models/location/location-key';

type AreaDefinition = Pick<AreaReference, 'name' | 'companyKey' | 'locationKey'>;

const AREA_DEFINITIONS = {
  [AREA_KEYS.SUPPLIER_GLOBAL_AREA]: {
    name: 'Supplier - Global Area',
    companyKey: COMPANY_KEYS.SUPPLIER,
    locationKey: null,
  },

  [AREA_KEYS.SUPPLIER_LOCATION_01_AREA_01]: {
    name: 'Supplier - Location 01 - Area 01',
    companyKey: COMPANY_KEYS.SUPPLIER,
    locationKey: LOCATION_KEYS.SUPPLIER_LOCATION_01,
  },

  [AREA_KEYS.SUPPLIER_LOCATION_01_MAIN_AREA]: {
    name: 'Supplier - Location 01 - Main Area',
    companyKey: COMPANY_KEYS.SUPPLIER,
    locationKey: LOCATION_KEYS.SUPPLIER_LOCATION_01,
  },

  [AREA_KEYS.SUPPLIER_LOCATION_02_AREA_01]: {
    name: 'Supplier - Location 02 - Area 01',
    companyKey: COMPANY_KEYS.SUPPLIER,
    locationKey: LOCATION_KEYS.SUPPLIER_LOCATION_02,
  },

  [AREA_KEYS.SUPPLIER_LOCATION_03_AREA_01]: {
    name: 'Supplier - Location 03 - Area 01',
    companyKey: COMPANY_KEYS.SUPPLIER,
    locationKey: LOCATION_KEYS.SUPPLIER_LOCATION_03,
  },

  [AREA_KEYS.SUPPLIER_EXPRESS_1_GLOBAL_AREA]: {
    name: 'Supplier Express 1 - Global Area',
    companyKey: COMPANY_KEYS.SUPPLIER_EXPRESS_1,
    locationKey: null,
  },

  [AREA_KEYS.SUPPLIER_EXPRESS_1_LOCATION_01_AREA_01]: {
    name: 'Supplier Express 1 - Location 01 - Area 01',
    companyKey: COMPANY_KEYS.SUPPLIER_EXPRESS_1,
    locationKey: LOCATION_KEYS.SUPPLIER_EXPRESS_1_LOCATION_01,
  },

  [AREA_KEYS.SUPPLIER_EXPRESS_1_LOCATION_01_AREA_02]: {
    name: 'Supplier Express 1 - Location 01 - Area 02',
    companyKey: COMPANY_KEYS.SUPPLIER_EXPRESS_1,
    locationKey: LOCATION_KEYS.SUPPLIER_EXPRESS_1_LOCATION_01,
  },

  [AREA_KEYS.SUPPLIER_EXPRESS_1_LOCATION_02_AREA_01]: {
    name: 'Supplier Express 1 - Location 02 - Area 01',
    companyKey: COMPANY_KEYS.SUPPLIER_EXPRESS_1,
    locationKey: LOCATION_KEYS.SUPPLIER_EXPRESS_1_LOCATION_02,
  },

  [AREA_KEYS.SUPPLIER_EXPRESS_1_LOCATION_03_MAIN_AREA]: {
    name: 'Supplier Express 1 - Location 03 - Main Area',
    companyKey: COMPANY_KEYS.SUPPLIER_EXPRESS_1,
    locationKey: LOCATION_KEYS.SUPPLIER_EXPRESS_1_LOCATION_03,
  },

  [AREA_KEYS.OWNER_1_GLOBAL_AREA_01]: {
    name: 'Owner 1 - Global Area 01',
    companyKey: COMPANY_KEYS.OWNER_1,
    locationKey: null,
  },

  [AREA_KEYS.OWNER_1_GLOBAL_AREA_02]: {
    name: 'Owner 1 - Global Area 02',
    companyKey: COMPANY_KEYS.OWNER_1,
    locationKey: null,
  },

  [AREA_KEYS.OWNER_1_LOCATION_01_AREA_01]: {
    name: 'Owner 1 - Location 01 - Area 01',
    companyKey: COMPANY_KEYS.OWNER_1,
    locationKey: LOCATION_KEYS.OWNER_1_LOCATION_01,
  },

  [AREA_KEYS.OWNER_1_LOCATION_01_AREA_02]: {
    name: 'Owner 1 - Location 01 - Area 02',
    companyKey: COMPANY_KEYS.OWNER_1,
    locationKey: LOCATION_KEYS.OWNER_1_LOCATION_01,
  },

  [AREA_KEYS.OWNER_2_GLOBAL_AREA]: {
    name: 'Owner 2 - Global Area',
    companyKey: COMPANY_KEYS.OWNER_2,
    locationKey: null,
  },

  [AREA_KEYS.OWNER_2_LOCATION_02_AREA_01]: {
    name: 'Owner 2 - Location 02 - Area 01',
    companyKey: COMPANY_KEYS.OWNER_2,
    locationKey: LOCATION_KEYS.OWNER_2_LOCATION_02,
  },
} satisfies Record<AreaKey, AreaDefinition>;

const AREA_IDS_BY_ENVIRONMENT = {
  [Environment.BETA]: BETA_AREA_IDS,
  [Environment.TEST]: TEST_PRODUCTION_AREA_IDS,
  [Environment.PRODUCTION]: TEST_PRODUCTION_AREA_IDS,
} satisfies Record<Environment, Partial<Record<AreaKey, number>>>;

function resolveArea(key: AreaKey): AreaReference {
  const environment = runtimeConfig.environment;
  const id = AREA_IDS_BY_ENVIRONMENT[environment][key];

  if (id == null) {
    throw new Error(`Area '${key}' is not configured for environment '${environment}'.`);
  }

  return {
    key,
    id,
    ...AREA_DEFINITIONS[key],
  };
}

export const AREAS = Object.fromEntries(
  (Object.keys(AREA_DEFINITIONS) as AreaKey[]).map((key) => [key, resolveArea(key)]),
) as Readonly<Record<AreaKey, AreaReference>>;
