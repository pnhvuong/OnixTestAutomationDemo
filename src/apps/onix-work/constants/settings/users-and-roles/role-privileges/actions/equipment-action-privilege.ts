export const EQUIPMENT_ACTION_PRIVILEGES = {
  EDIT_ACTIVE_STATUS: 'Edit active status',
  EDIT_LOCATION: 'Edit location',
  EDIT_AREA: 'Edit area',
  EDIT_PLACEMENT: 'Edit placement',
  EDIT_CONTACTS: 'Edit contacts',
  EDIT_GLOBAL_ID: 'Edit global ID',
  EDIT_JOB_INTERVALS: 'Edit job intervals',
  CHECK_OUT_IN_EQUIPMENT: 'Check out/in equipment (Onix Worker)',
  CREATE_NEW_EDIT_ALL_REMAINING: 'Create new/edit all remaining information',
} as const;

export type EquipmentActionPrivilegeName =
  (typeof EQUIPMENT_ACTION_PRIVILEGES)[keyof typeof EQUIPMENT_ACTION_PRIVILEGES];
