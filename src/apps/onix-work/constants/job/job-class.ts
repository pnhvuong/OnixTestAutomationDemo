export const JOB_CLASSES = {
  MANDATORY_INSPECTION: 'Mandatory inspection',
  PREVENTIVE_MAINTENANCE: 'Preventive maintenance',
  OPERATOR_JOB: 'Operator job',
} as const;

export type JobClassName = (typeof JOB_CLASSES)[keyof typeof JOB_CLASSES];
