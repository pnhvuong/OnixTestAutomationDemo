export const EQUIPMENT_LEFT_TOOLBAR_COMMANDS = {
  EDIT: { iconName: 'Edit', displayName: 'Edit' },
  JOBS: { iconName: 'OIJob', displayName: 'Jobs' },
  ISSUES: { iconName: 'OIIssue', displayName: 'Issues' },
  DOCUMENTS: { iconName: 'Documentation', displayName: 'Documents' },
  PICTURES: { iconName: 'OIImage', displayName: 'Pictures' },
  MAPS: { iconName: 'MapLayers', displayName: 'Maps' },
  NEW_JOB: { iconName: 'OIJobPlus', displayName: 'New job' },
  QUICK_INSPECTION: {
    iconName: 'OIQuickInspection',
    displayName: 'Quick inspection',
  },
  CREATE_COPY: { iconName: 'Copy', displayName: 'Create copy' },
  DISCUSSION: { iconName: 'Chat', displayName: 'Discussion' },
  EDIT_OWNERSHIP: { iconName: 'Switch', displayName: 'Edit ownership' },
  LINK_TO_PRODUCT: {
    iconName: 'ProductRelease',
    displayName: 'Link to product',
  },
  ADD_TO_RENTAL_PROJECT: {
    iconName: 'Add',
    displayName: 'Add to rental project',
  },
  CHECKLIST: { iconName: 'CheckList', displayName: 'Checklist' },
  COPY_LINK: { iconName: 'Link', displayName: 'Copy link' },
  LINK_TAG_WITH_SCANNER: {
    iconName: 'OIRFID',
    displayName: 'Link tag with scanner',
  },
  DELETE: { iconName: 'Delete', displayName: 'Delete' },
} as const;

export type EquipmentLeftToolbarCommand =
  (typeof EQUIPMENT_LEFT_TOOLBAR_COMMANDS)[keyof typeof EQUIPMENT_LEFT_TOOLBAR_COMMANDS];
