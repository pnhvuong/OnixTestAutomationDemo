import { ACCESS_ACTION_PRIVILEGES } from './actions/access-action-privilege';
import { EQUIPMENT_ACTION_PRIVILEGES } from './actions/equipment-action-privilege';
import { BOOLEAN_JOB_ACTION_PRIVILEGES } from './actions/job-action-privilege';
import { PRIVILEGE_GROUPS } from './privilege-group';

export const GROUP_BOOLEAN_ACTION_PRIVILEGES = {
  [PRIVILEGE_GROUPS.ACCESS]: ACCESS_ACTION_PRIVILEGES,
  [PRIVILEGE_GROUPS.EQUIPMENT]: EQUIPMENT_ACTION_PRIVILEGES,
  [PRIVILEGE_GROUPS.JOB]: BOOLEAN_JOB_ACTION_PRIVILEGES,
} as const;

export type PrivilegeGroupWithBooleanActions = keyof typeof GROUP_BOOLEAN_ACTION_PRIVILEGES;

export type BooleanActionPrivilegeNameByGroup<TGroup extends PrivilegeGroupWithBooleanActions> =
  Extract<
    (typeof GROUP_BOOLEAN_ACTION_PRIVILEGES)[TGroup][keyof (typeof GROUP_BOOLEAN_ACTION_PRIVILEGES)[TGroup]],
    string
  >;
