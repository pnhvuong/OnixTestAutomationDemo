import { UserAccountStatus } from '@onix-work/constants/settings/users-and-roles/user-account-status';
import { UserLicenseType } from '@onix-work/constants/settings/users-and-roles/user-license-type';
import { RolePrivilegeConfig } from './role-privilege-config';

export interface UserRolePrivilegeConfig {
  userEmail: string;
  roleName: string;
  license: UserLicenseType;
  accountStatus: UserAccountStatus;
  rolePrivileges: RolePrivilegeConfig;
}
