import { AccessActionPrivilegeName } from '@onix-work/constants/settings/users-and-roles/role-privileges/actions/access-action-privilege';
import { EquipmentActionPrivilegeName } from '@onix-work/constants/settings/users-and-roles/role-privileges/actions/equipment-action-privilege';
import { BooleanJobActionPrivilegeName } from '@onix-work/constants/settings/users-and-roles/role-privileges/actions/job-action-privilege';
import { PRIVILEGE_GROUPS } from '@onix-work/constants/settings/users-and-roles/role-privileges/privilege-group';

type ActionPrivilegeState<T extends string> = Partial<Record<T, boolean>>;

export type GroupActionPrivilegeConfig = {
  [PRIVILEGE_GROUPS.ACCESS]?: ActionPrivilegeState<AccessActionPrivilegeName>;

  [PRIVILEGE_GROUPS.EQUIPMENT]?: ActionPrivilegeState<EquipmentActionPrivilegeName>;

  [PRIVILEGE_GROUPS.JOB]?: ActionPrivilegeState<BooleanJobActionPrivilegeName>;
};
