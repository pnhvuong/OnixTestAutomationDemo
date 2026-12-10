import { EquipmentDetailsAction } from '@onix-work/models/equipment/details/equipment-details-action.enum';

const ACTION_LABELS: Record<EquipmentDetailsAction, string> = {
  [EquipmentDetailsAction.NEW_JOB]: 'New job',
  [EquipmentDetailsAction.CREATE_COPY]: 'Create copy',
  [EquipmentDetailsAction.DISCUSSION]: 'Discussion',
  [EquipmentDetailsAction.COPY_LINK]: 'Copy link',
  [EquipmentDetailsAction.MAIN_SUB_EQUIPMENT]: 'Main/sub equipment',
  [EquipmentDetailsAction.LINK_TO_PRODUCT]: 'Link to product',
  [EquipmentDetailsAction.CHECKLIST]: 'Checklist',
  [EquipmentDetailsAction.LINK_TAG_WITH_SCANNER]: 'Link tag with scanner',
  [EquipmentDetailsAction.DELETE]: 'Delete',
};

export function getEquipmentDetailsActionLabel(action: EquipmentDetailsAction): string {
  return ACTION_LABELS[action];
}
