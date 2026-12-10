import { ArrMovement } from '@onix-console/constants/orders/arr-movement';
import { Currency } from '@onix-console/constants/orders/currency';
import { OrderOrigin } from '@onix-console/constants/orders/order-origin';
import { OrderStatus } from '@onix-console/constants/orders/order-status';
import { expect, test } from '@onix-console/fixtures/onix-console.fixture';
import { OrderListFlow } from '@onix-console/flows/order-list.flow';
import { toExpectedOrderListItem } from '@onix-console/mappers/order-list-item.mapper';

test(
  'should display created order consistently',
  {
    tag: ['@p2', '@oc', '@smoke', '@orders'],
  },
  async ({ readonlyConsolePage }) => {
    const expectedOrder = {
      orderNumber: '00100486',
      orderStatus: OrderStatus.Draft,
      orderOrigin: OrderOrigin.Opportunity,
      accountName: 'Onix Test Account 01',
      billToAccount: 'Onix Test Account 01',
      total: 63770.72,
      currency: Currency.NOK,
      poReference: 'na',
      arrMovement: ArrMovement.NewSale,
    };

    const orderListFlow = new OrderListFlow(readonlyConsolePage);

    const actualOrder = await orderListFlow.findOrder(expectedOrder.orderNumber);

    await test.step('Verify order list contains exactly one item', async () => {
      await expect.poll(() => orderListFlow.getTotalItemCount()).toBe('1');
    });

    await test.step('Verify order details in the list', async () => {
      expect(actualOrder).toMatchObject(toExpectedOrderListItem(expectedOrder));
    });
  },
);
