export const COMPANY_TYPES = {
  MEMBER: 'MEMBER',
  NON_MEMBER: 'NON_MEMBER',
} as const;

export type CompanyType = (typeof COMPANY_TYPES)[keyof typeof COMPANY_TYPES];
