export const BOOLEAN_JOB_ACTION_PRIVILEGES = {
  FILING_JOB: 'Filing job',
  FILING_OTHERS_JOB: "Filing other's job",
  RESPONSIBLE_PERSON_ON_MANDATORY_INSPECTION: 'Responsible person on mandatory inspection job',
  RESPONSIBLE_PERSON_ON_CERTIFICATE: 'Responsible person on certificate job',
  VERIFIER_PERSON_ON_MANDATORY_INSPECTION: 'Verifier person on mandatory inspection job',
  EDIT_JOB_INTERVALS: 'Edit job intervals',
} as const;

export const JOB_ACTION_PRIVILEGES = {
  ...BOOLEAN_JOB_ACTION_PRIVILEGES,

  AVAILABLE_JOB_CLASS: 'Available job class',
  DEFAULT_JOB_CLASS: 'Default job class',
} as const;

export type BooleanJobActionPrivilegeName =
  (typeof BOOLEAN_JOB_ACTION_PRIVILEGES)[keyof typeof BOOLEAN_JOB_ACTION_PRIVILEGES];

export type JobActionPrivilegeName =
  (typeof JOB_ACTION_PRIVILEGES)[keyof typeof JOB_ACTION_PRIVILEGES];
