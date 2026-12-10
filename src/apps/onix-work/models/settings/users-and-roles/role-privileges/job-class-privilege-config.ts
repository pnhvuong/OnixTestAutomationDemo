import { JobClassName } from '@onix-work/constants/job/job-class';

export interface JobClassPrivilegeConfig {
  availableJobClasses?: readonly JobClassName[];
  defaultJobClass: JobClassName;
}
