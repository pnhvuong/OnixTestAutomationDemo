export const AppRoutes = {
  NO_ACCESS: '/no-access',
  LOGIN: 'login',
  HOME: '/home',
  ORDERS: '/order',
  PRODUCTS: '/product',
} as const;

export type AppRoute = (typeof AppRoutes)[keyof typeof AppRoutes];
