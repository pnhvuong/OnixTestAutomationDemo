import { Environment } from '@framework/config/environment/environment.enum';
import { runtimeConfig } from '@framework/config/runtime.config';

import { BETA_LOCATION_IDS } from '@onix-work/config/environment/beta/location-ids';
import { TEST_PRODUCTION_LOCATION_IDS } from '@onix-work/config/environment/test-production/location-ids';
import { COMPANY_KEYS, type CompanyKey } from '@shared/models/company/company-key';

import { LOCATION_KEYS, type LocationKey } from '../models/location/location-key';
import { LocationReference } from '../models/location/location-reference';

type LocationDefinition = Pick<LocationReference, 'name' | 'companyKey'>;

const LOCATION_DEFINITIONS = {
  [LOCATION_KEYS.SUPPLIER_LOCATION_01]: {
    name: 'Supplier - Location 01',
    companyKey: COMPANY_KEYS.SUPPLIER,
  },

  [LOCATION_KEYS.SUPPLIER_LOCATION_02]: {
    name: 'Supplier - Location 02',
    companyKey: COMPANY_KEYS.SUPPLIER,
  },

  [LOCATION_KEYS.SUPPLIER_LOCATION_03]: {
    name: 'Supplier - Location 03',
    companyKey: COMPANY_KEYS.SUPPLIER,
  },

  [LOCATION_KEYS.SUPPLIER_LOCATION_SWITCHABLE]: {
    name: 'Supplier - Location Switchable',
    companyKey: COMPANY_KEYS.SUPPLIER,
  },

  [LOCATION_KEYS.SUPPLIER_EXPRESS_1_LOCATION_01]: {
    name: 'Supplier Express 1 - Location 01',
    companyKey: COMPANY_KEYS.SUPPLIER_EXPRESS_1,
  },

  [LOCATION_KEYS.SUPPLIER_EXPRESS_1_LOCATION_02]: {
    name: 'Supplier Express 1 - Location 02',
    companyKey: COMPANY_KEYS.SUPPLIER_EXPRESS_1,
  },

  [LOCATION_KEYS.SUPPLIER_EXPRESS_1_LOCATION_03]: {
    name: 'Supplier Express 1 - Location 03',
    companyKey: COMPANY_KEYS.SUPPLIER_EXPRESS_1,
  },

  [LOCATION_KEYS.SUPPLIER_EXPRESS_1_LOCATION_SWITCHABLE]: {
    name: 'Supplier Express 1 - Location Switchable',
    companyKey: COMPANY_KEYS.SUPPLIER_EXPRESS_1,
  },

  [LOCATION_KEYS.OWNER_1_LOCATION_01]: {
    name: 'Owner 1 - Location 01',
    companyKey: COMPANY_KEYS.OWNER_1,
  },

  [LOCATION_KEYS.OWNER_1_LOCATION_02]: {
    name: 'Owner 1 - Location 02',
    companyKey: COMPANY_KEYS.OWNER_1,
  },

  [LOCATION_KEYS.OWNER_1_LOCATION_03]: {
    name: 'Owner 1 - Location 03',
    companyKey: COMPANY_KEYS.OWNER_1,
  },

  [LOCATION_KEYS.OWNER_1_LOCATION_SWITCHABLE]: {
    name: 'Owner 1 - Location Switchable',
    companyKey: COMPANY_KEYS.OWNER_1,
  },

  [LOCATION_KEYS.OWNER_2_LOCATION_01]: {
    name: 'Owner 2 - Location 01',
    companyKey: COMPANY_KEYS.OWNER_2,
  },

  [LOCATION_KEYS.OWNER_2_LOCATION_02]: {
    name: 'Owner 2 - Location 02',
    companyKey: COMPANY_KEYS.OWNER_2,
  },

  [LOCATION_KEYS.OWNER_2_LOCATION_03]: {
    name: 'Owner 2 - Location 03',
    companyKey: COMPANY_KEYS.OWNER_2,
  },

  [LOCATION_KEYS.OWNER_2_LOCATION_SWITCHABLE]: {
    name: 'Owner 2 - Location Switchable',
    companyKey: COMPANY_KEYS.OWNER_2,
  },
} satisfies Record<LocationKey, LocationDefinition>;

const LOCATION_IDS_BY_ENVIRONMENT = {
  [Environment.BETA]: BETA_LOCATION_IDS,
  [Environment.TEST]: TEST_PRODUCTION_LOCATION_IDS,
  [Environment.PRODUCTION]: TEST_PRODUCTION_LOCATION_IDS,
} satisfies Record<Environment, Partial<Record<LocationKey, number>>>;

function resolveLocation(key: LocationKey): LocationReference {
  const environment = runtimeConfig.environment;
  const id = LOCATION_IDS_BY_ENVIRONMENT[environment][key];

  if (id == null) {
    throw new Error(`Location '${key}' is not configured for environment '${environment}'.`);
  }

  return {
    key,
    id,
    ...LOCATION_DEFINITIONS[key],
  };
}

export const LOCATIONS = Object.fromEntries(
  (Object.keys(LOCATION_DEFINITIONS) as LocationKey[]).map((key) => [key, resolveLocation(key)]),
) as Readonly<Record<LocationKey, LocationReference>>;

export const STABLE_LOCATIONS_BY_COMPANY = {
  [COMPANY_KEYS.SUPPLIER]: [
    LOCATIONS.SUPPLIER_LOCATION_01,
    LOCATIONS.SUPPLIER_LOCATION_02,
    LOCATIONS.SUPPLIER_LOCATION_03,
  ],

  [COMPANY_KEYS.SUPPLIER_EXPRESS_1]: [
    LOCATIONS.SUPPLIER_EXPRESS_1_LOCATION_01,
    LOCATIONS.SUPPLIER_EXPRESS_1_LOCATION_02,
    LOCATIONS.SUPPLIER_EXPRESS_1_LOCATION_03,
  ],

  [COMPANY_KEYS.OWNER_1]: [
    LOCATIONS.OWNER_1_LOCATION_01,
    LOCATIONS.OWNER_1_LOCATION_02,
    LOCATIONS.OWNER_1_LOCATION_03,
  ],

  [COMPANY_KEYS.OWNER_2]: [
    LOCATIONS.OWNER_2_LOCATION_01,
    LOCATIONS.OWNER_2_LOCATION_02,
    LOCATIONS.OWNER_2_LOCATION_03,
  ],
} as const satisfies Partial<Record<CompanyKey, readonly LocationReference[]>>;

export const DEFAULT_LOCATIONS_BY_COMPANY = {
  [COMPANY_KEYS.SUPPLIER]: LOCATIONS.SUPPLIER_LOCATION_01,
  [COMPANY_KEYS.SUPPLIER_EXPRESS_1]: LOCATIONS.SUPPLIER_EXPRESS_1_LOCATION_01,
  [COMPANY_KEYS.OWNER_1]: LOCATIONS.OWNER_1_LOCATION_01,
  [COMPANY_KEYS.OWNER_2]: LOCATIONS.OWNER_2_LOCATION_01,
} as const satisfies Partial<Record<CompanyKey, LocationReference>>;
