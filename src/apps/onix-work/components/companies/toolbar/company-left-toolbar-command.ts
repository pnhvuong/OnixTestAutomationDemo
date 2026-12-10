export const COMPANY_LEFT_TOOLBAR_COMMANDS = {
  EDIT: { iconName: 'Edit', displayName: 'Edit' },
  VIEW_CONNECTION: { iconName: 'View', displayName: 'View connection' },
  LOOK_FOR_EQUIPMENT: {
    iconName: 'SearchData',
    displayName: 'Look for equipment',
  },
} as const;

export type CompanyLeftToolbarCommand =
  (typeof COMPANY_LEFT_TOOLBAR_COMMANDS)[keyof typeof COMPANY_LEFT_TOOLBAR_COMMANDS];
