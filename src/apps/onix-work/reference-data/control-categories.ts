import {
  CONTROL_CATEGORY_KEYS,
  type ControlCategoryKey,
} from '../models/control-category/control-category-key';
import type { ControlCategoryReference } from '../models/control-category/control-category-reference';

export const CONTROL_CATEGORIES = {
  [CONTROL_CATEGORY_KEYS.NA]: {
    id: 101,
    code: 'NA',
    name: 'Not Applicable',
  },

  [CONTROL_CATEGORY_KEYS.CX]: {
    id: 127,
    code: 'CX',
    name: 'Telescopic truck',
  },

  [CONTROL_CATEGORY_KEYS.C1]: {
    id: 128,
    code: 'C1',
    name: 'Telescopic truck with lifting capacity up to 10 tons',
  },

  [CONTROL_CATEGORY_KEYS.C2]: {
    id: 129,
    code: 'C2',
    name: 'Slewing telescopic truck with lifting capacity up to 10 tons',
  },

  [CONTROL_CATEGORY_KEYS.R2]: {
    id: 17,
    code: 'R2',
    name: 'Fibre sling',
  },
} as const satisfies Record<ControlCategoryKey, ControlCategoryReference>;
