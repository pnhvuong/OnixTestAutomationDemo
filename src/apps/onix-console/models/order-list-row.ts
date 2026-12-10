export interface OrderListRow {
  orderNumber: string;
  orderStatus: string;
  orderOrigin: string;
  accountName: string;
  billToAccount: string;
  total: string;
  currency: string;
  createdDate: string;
  poReference?: string;
  invoiceNumber?: string;
  arrMovement: string;
}
