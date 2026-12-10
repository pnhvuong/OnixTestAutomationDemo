export const FluentIcon = {
  CHECK_MARK: 'CheckMark',
  CLEAR_FILTER: 'ClearFilter',
  FILTER: 'Filter',
  PINNED: 'Pinned',
  PIN: 'Pin',
  CHEVRON_DOWN: 'ChevronDown',
  CHEVRON_DOWN_MED: 'ChevronDownMed',
  TABLE: 'Table',
  COLUMN_RIGHT_TWO_THIRDS: 'ColumnRightTwoThirds',
} as const;

export type FluentIconName = (typeof FluentIcon)[keyof typeof FluentIcon];
