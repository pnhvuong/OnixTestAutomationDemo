import { EquipmentView } from '@onix-work/constants/equipment/equipment-view.enum';

const EQUIPMENT_VIEW_LABELS: Readonly<Record<EquipmentView, string>> = {
  [EquipmentView.ALL_EQUIPMENT]: 'All equipment',
};

export function getEquipmentViewLabel(view: EquipmentView): string {
  return EQUIPMENT_VIEW_LABELS[view];
}

export const EQUIPMENT_PICK_VIEW_LABEL = 'Pick a view...';
