export const AppRoutes = {
  NO_ACCESS: '/no-access',
  HOME: '/home',
  LANGUAGE_DEFAULTS: '/company-defaults/language-defaults',
  SEARCH_LIMITS: '/company-defaults/search-limits',
} as const;

export type AppRoute = (typeof AppRoutes)[keyof typeof AppRoutes];
