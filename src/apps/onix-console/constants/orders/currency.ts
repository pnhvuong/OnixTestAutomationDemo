export const Currency = {
  NOK: 'NOK',
  USD: 'USD',
} as const;

export type Currency = (typeof Currency)[keyof typeof Currency];
