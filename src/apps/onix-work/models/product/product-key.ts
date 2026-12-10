export const PRODUCT_KEYS = {
  SUPPLIER_UNIQUE_01: 'AUTO_Supplier_Product_Unique_01',
  SUPPLIER_PART_01: 'AUTO_Supplier_Product_Part_01',
  SUPPLIER_STOCK_01: 'AUTO_Supplier_Product_StockGoods_01',
  SUPPLIER_CONSUMABLE_01: 'AUTO_Supplier_Product_ConsumableGoods_01',

  SUPPLIER_PART_WITH_PROPERTIES: 'AUTO_Supplier_Product_Part_WithProperties',
} as const;

export type ProductKey = (typeof PRODUCT_KEYS)[keyof typeof PRODUCT_KEYS];
