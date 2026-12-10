import { FilterCriterion } from '@shared/types/filter-criterion';

export const ORDERS_FILTER_CRITERIA = {
  ORDER_NUMBER: {
    label: 'Order number',
    interactionType: 'text',
  },

  ACCOUNT_NAME: {
    label: 'Account name',
    interactionType: 'lookup',
  },

  PO_REFERENCE: {
    label: 'PO reference',
    interactionType: 'text',
  },

  ORDER_STATUS: {
    label: 'Order status',
    interactionType: 'dropdown',
  },

  ORDER_ORIGIN: {
    label: 'Order origin',
    interactionType: 'dropdown',
  },

  ARR_MOVEMENT: {
    label: 'ARR movement',
    interactionType: 'dropdown',
  },

  PRODUCT_NAME: {
    label: 'Product name',
    interactionType: 'text',
  },

  DELIVERY_METHOD: {
    label: 'Delivery method',
    interactionType: 'dropdown',
  },

  TRACKING_NUMBER: {
    label: 'Tracking number',
    interactionType: 'text',
  },
} as const satisfies Record<string, FilterCriterion>;

export type OrdersFilterCriterion =
  (typeof ORDERS_FILTER_CRITERIA)[keyof typeof ORDERS_FILTER_CRITERIA];

export type OrdersTextFilterCriterion = Extract<OrdersFilterCriterion, { interactionType: 'text' }>;
