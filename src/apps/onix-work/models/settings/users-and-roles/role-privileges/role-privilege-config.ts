import { JobClassName } from '@onix-work/constants/job/job-class';
import { GroupAccessLevelConfig } from './group-access-level-config';
import { GroupActionPrivilegeConfig } from './group-action-privilege-config';

export interface RolePrivilegeConfig {
  groupAccessLevels: GroupAccessLevelConfig;
  groupActionPrivileges?: GroupActionPrivilegeConfig;
  defaultJobClass?: JobClassName;
}
