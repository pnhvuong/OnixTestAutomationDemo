import { ExpectedOrder } from '@onix-console/models/expect-order';
import { OrderListRow } from '@onix-console/models/order-list-row';

function formatOrderTotal(total: number): string {
  return new Intl.NumberFormat('nb-NO', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
    .format(total)
    .replace(/[\u00A0\u202F]/g, ' ');
}

export function toExpectedOrderListItem(order: ExpectedOrder): Partial<OrderListRow> {
  const { total, currency, ...rest } = order;

  return {
    ...rest,

    ...(total !== undefined && {
      total: formatOrderTotal(total),
    }),

    ...(currency !== undefined && {
      currency: currency.toUpperCase(),
    }),
  } satisfies Partial<OrderListRow>;
}
