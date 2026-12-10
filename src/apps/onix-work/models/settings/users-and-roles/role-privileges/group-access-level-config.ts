import { ConfigurablePrivilegeGroupName } from '@onix-work/constants/settings/users-and-roles/role-privileges/privilege-group';
import { RoleAccessLevel } from '@onix-work/constants/settings/users-and-roles/role-privileges/role-access-level';

export type GroupAccessLevelConfig = Partial<
  Record<ConfigurablePrivilegeGroupName, RoleAccessLevel>
>;
