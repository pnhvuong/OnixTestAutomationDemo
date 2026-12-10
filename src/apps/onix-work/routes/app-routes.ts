export const AppRoutes = {
  HOME: '/Home',
  NO_ACCESS: '/Home/NoAccess',
  SYSTEM_MESSAGES: '/Home/SystemMessage',
  SETTINGS: '/Setting',
  COMPANIES: '/Company',
  EQUIPMENT: '/Equipment',
} as const;

export type AppRoute = (typeof AppRoutes)[keyof typeof AppRoutes];
