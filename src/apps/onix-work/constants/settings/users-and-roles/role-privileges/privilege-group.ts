export const PRIVILEGE_GROUPS = {
  ACCESS: 'Access',
  ONIX_SHOP: 'Onix Shop',
  EQUIPMENT: 'Equipment',
  JOB: 'Job',
  ISSUE: 'Issue',
  DOCUMENT: 'Document',
  ORDER: 'Order',
  RENTAL: 'Rental',
  PRODUCT: 'Product',
  PROJECT: 'Project',
  DASHBOARD: 'Dashboard',
  COMPANIES: 'Companies',
  VIEW_AND_CHART: 'View and chart',
  MAP_AND_POSITION: 'Map and position',
  SETTINGS: 'Settings',
  ONIX_ADMIN: 'Onix Admin',
  PARTNER_ADMINISTRATOR_ACCESS: 'Partner administrator access',
  INTEGRATION: 'Integration',
  LICENSE: 'License',
} as const;

export type PrivilegeGroupName = (typeof PRIVILEGE_GROUPS)[keyof typeof PRIVILEGE_GROUPS];

export type ConfigurablePrivilegeGroupName = Exclude<
  PrivilegeGroupName,
  typeof PRIVILEGE_GROUPS.ACCESS
>;

export const CONFIGURABLE_PRIVILEGE_GROUPS = Object.values(PRIVILEGE_GROUPS).filter(
  (groupName): groupName is ConfigurablePrivilegeGroupName => groupName !== PRIVILEGE_GROUPS.ACCESS,
);
