export const AppRoutes = {
  SHOP: '/shop',
} as const;

export type AppRoute = (typeof AppRoutes)[keyof typeof AppRoutes];
