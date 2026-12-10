export const OrderOrigin = {
  Shop: 'Shop',
  Quote: 'Quote',
  Opportunity: 'Opportunity',
  ContractRenewal: 'Contract renewal',
  ContractReduction: 'Contract reduction',
  ManualCreation: 'Manual creation',
} as const;

export type OrderOrigin = (typeof OrderOrigin)[keyof typeof OrderOrigin];
