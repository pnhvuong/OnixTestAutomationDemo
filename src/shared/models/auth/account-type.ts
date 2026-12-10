export const AccountType = {
  GLOBAL_ADMIN: 'global-admin',
  ADMIN: 'admin',
  USER: 'user',
} as const;

export type AccountType = (typeof AccountType)[keyof typeof AccountType];
