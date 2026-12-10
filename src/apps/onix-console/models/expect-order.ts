import type { OrderListRow } from './order-list-row';

export type ExpectedOrder = Partial<Omit<OrderListRow, 'total'>> & {
  orderNumber: string;
  total?: number;
};
