import { FluentIcon, FluentIconName } from '@framework/constants/fluent-icon.constant';
import { LAYOUT_MODES, LayoutMode } from '@onix-work/models/layout/layout-mode';

const EQUIPMENT_LAYOUT_MODE_BY_ICON: Readonly<Partial<Record<FluentIconName, LayoutMode>>> = {
  [FluentIcon.TABLE]: LAYOUT_MODES.TABLE,
  [FluentIcon.COLUMN_RIGHT_TWO_THIRDS]: LAYOUT_MODES.SPLIT,
};

const EQUIPMENT_LAYOUT_LABELS: Readonly<Record<LayoutMode, string>> = {
  [LAYOUT_MODES.TABLE]: 'Table',
  [LAYOUT_MODES.SPLIT]: 'Split',
};

export function getEquipmentLayoutModeByIcon(icon: FluentIconName): LayoutMode {
  const layoutMode = EQUIPMENT_LAYOUT_MODE_BY_ICON[icon];

  if (!layoutMode) {
    throw new Error(`Unsupported equipment layout icon: '${icon}'.`);
  }

  return layoutMode;
}
export function getEquipmentLayoutLabel(layout: LayoutMode): string {
  return EQUIPMENT_LAYOUT_LABELS[layout];
}
