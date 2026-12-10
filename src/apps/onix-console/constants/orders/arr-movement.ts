export const ArrMovement = {
  None: '(None)',
  NewSale: 'New sale',
  Upsell: 'Upsell',
  Expansion: 'Expansion',
  PriceChanges: 'Price changes',
  Contraction: 'Contraction',
  Chum: 'Chum',
} as const;

export type ArrMovement = (typeof ArrMovement)[keyof typeof ArrMovement];
