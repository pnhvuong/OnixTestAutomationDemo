export const LAYOUT_MODES = {
  TABLE: 'table',
  SPLIT: 'split',
} as const;

export type LayoutMode = (typeof LAYOUT_MODES)[keyof typeof LAYOUT_MODES];
