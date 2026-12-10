export const TEST_PRIORITIES = {
  P1: 'P1',
  P2: 'P2',
  P3: 'P3',
  P4: 'P4',
} as const;

export type TestPriority = (typeof TEST_PRIORITIES)[keyof typeof TEST_PRIORITIES];
