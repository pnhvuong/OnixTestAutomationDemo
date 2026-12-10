export const CONTROL_CATEGORY_KEYS = {
  NA: 'NA',
  CX: 'CX',
  C1: 'C1',
  C2: 'C2',
  R2: 'R2',
} as const;

export type ControlCategoryKey = (typeof CONTROL_CATEGORY_KEYS)[keyof typeof CONTROL_CATEGORY_KEYS];
