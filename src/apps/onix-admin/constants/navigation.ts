export const SidebarMenu = {
  COMPANY_DEFAULT: 'Company defaults',
} as const;

export const SecondaryMenu = {
  LANGUAGE_DEFAULTS: 'Language defaults',
  COMPANY_CONTACTS: 'Company contacts',
  SEARCH_LIMITS: 'Search limits',
} as const;

export const NavigationTarget = {
  LANGUAGE_DEFAULTS: {
    sidebar: SidebarMenu.COMPANY_DEFAULT,
    secondary: SecondaryMenu.LANGUAGE_DEFAULTS,
  },

  COMPANY_CONTACTS: {
    sidebar: SidebarMenu.COMPANY_DEFAULT,
    secondary: SecondaryMenu.COMPANY_CONTACTS,
  },

  SEARCH_LIMITS: {
    sidebar: SidebarMenu.COMPANY_DEFAULT,
    secondary: SecondaryMenu.SEARCH_LIMITS,
  },
} as const;

export type NavigationTarget = (typeof NavigationTarget)[keyof typeof NavigationTarget];
