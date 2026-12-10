export const ROLE_ACCESS_LEVELS = {
  FULL: 'Full',
  READ_ONLY: 'Read only',
  NO_ACCESS: 'No access',
} as const;

export type RoleAccessLevel = (typeof ROLE_ACCESS_LEVELS)[keyof typeof ROLE_ACCESS_LEVELS];
