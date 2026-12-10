import { ACCESS_ACTION_PRIVILEGES } from './actions/access-action-privilege';
import { EQUIPMENT_ACTION_PRIVILEGES } from './actions/equipment-action-privilege';
import { JOB_ACTION_PRIVILEGES } from './actions/job-action-privilege';
import { PRIVILEGE_GROUPS } from './privilege-group';

export const GROUP_ACTION_PRIVILEGES = {
  [PRIVILEGE_GROUPS.ACCESS]: ACCESS_ACTION_PRIVILEGES,
  [PRIVILEGE_GROUPS.EQUIPMENT]: EQUIPMENT_ACTION_PRIVILEGES,
  [PRIVILEGE_GROUPS.JOB]: JOB_ACTION_PRIVILEGES,
} as const;

export type PrivilegeGroupWithActions = keyof typeof GROUP_ACTION_PRIVILEGES;
