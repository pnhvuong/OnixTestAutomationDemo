import { Environment } from '@framework/config/environment/environment.enum';
import { runtimeConfig } from '@framework/config/runtime.config';
import { BETA_PRODUCT_IDS } from '@onix-work/config/environment/beta/products-ids';
import { TEST_PRODUCTION_PRODUCT_IDS } from '@onix-work/config/environment/test-production/products-ids';
import { PRODUCT_KEYS, ProductKey } from '@onix-work/models/product/product-key';
import { ProductReference } from '@onix-work/models/product/product-reference';

export const PRODUCT_DEFINITIONS = {
  [PRODUCT_KEYS.SUPPLIER_UNIQUE_01]: {
    name: 'AUTO_Supplier_Product_Unique_01',
  },

  [PRODUCT_KEYS.SUPPLIER_PART_01]: {
    name: 'AUTO_Supplier_Product_Part_01',
  },

  [PRODUCT_KEYS.SUPPLIER_STOCK_01]: {
    name: 'AUTO_Supplier_Product_StockGoods_01',
  },

  [PRODUCT_KEYS.SUPPLIER_CONSUMABLE_01]: {
    name: 'AUTO_Supplier_Product_ConsumableGoods_01',
  },

  [PRODUCT_KEYS.SUPPLIER_PART_WITH_PROPERTIES]: {
    name: 'AUTO_Supplier_Product_Part_WithProperties',
  },
} as const satisfies Record<ProductKey, { name: string }>;

const PRODUCT_IDS_BY_ENVIRONMENT = {
  [Environment.BETA]: BETA_PRODUCT_IDS,
  [Environment.TEST]: TEST_PRODUCTION_PRODUCT_IDS,
  [Environment.PRODUCTION]: TEST_PRODUCTION_PRODUCT_IDS,
} satisfies Record<Environment, Partial<Record<ProductKey, number>>>;

function resolveProduct(key: ProductKey): ProductReference {
  const environment = runtimeConfig.environment;
  const id = PRODUCT_IDS_BY_ENVIRONMENT[environment][key];

  if (id == null) {
    throw new Error(`Product '${key}' is not configured for environment '${environment}'.`);
  }

  return {
    key,
    id,
    ...PRODUCT_DEFINITIONS[key],
  };
}

export const PRODUCTS = Object.fromEntries(
  (Object.keys(PRODUCT_DEFINITIONS) as ProductKey[]).map((key) => [key, resolveProduct(key)]),
) as Readonly<Record<ProductKey, ProductReference>>;
