export const OrderStatus = {
  Draft: 'Draft',
  Published: 'Published',
  Ordered: 'Ordered',
  ReadyToPick: 'Ready to pick',
  ReadyToShip: 'Ready to ship',
  InTrasit: 'In trasit',
  Completed: 'Completed',
  Activated: 'Activated',
  Canceled: 'Canceled',
  Rejected: 'Rejected',
  Expired: 'Expired',
} as const;

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];
