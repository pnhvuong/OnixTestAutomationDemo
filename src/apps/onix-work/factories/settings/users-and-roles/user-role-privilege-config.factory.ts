import { UserAccountStatus } from '@onix-work/constants/settings/users-and-roles/user-account-status';
import { UserLicenseType } from '@onix-work/constants/settings/users-and-roles/user-license-type';
import { type RolePrivilegeConfig } from '../../../models/settings/users-and-roles/role-privileges/role-privilege-config';
import { type UserRolePrivilegeConfig } from '../../../models/settings/users-and-roles/role-privileges/user-role-privilege-config';

type CreateUserRolePrivilegeConfigOptions = {
  email: string;
  roleName?: string;
  license: UserLicenseType;
  rolePrivileges: RolePrivilegeConfig;
  accountStatus?: UserAccountStatus;
};

export class UserRolePrivilegeConfigFactory {
  private constructor() {}

  public static create(options: CreateUserRolePrivilegeConfigOptions): UserRolePrivilegeConfig {
    return {
      userEmail: options.email,
      roleName: options.roleName ?? this.generateRoleName(),
      license: options.license,
      accountStatus: options.accountStatus ?? UserAccountStatus.ACTIVE,
      rolePrivileges: options.rolePrivileges,
    };
  }

  private static generateRoleName(): string {
    const now = new Date();

    const timestamp =
      [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0'),
      ].join('') +
      '-' +
      [
        String(now.getHours()).padStart(2, '0'),
        String(now.getMinutes()).padStart(2, '0'),
        String(now.getSeconds()).padStart(2, '0'),
      ].join('');

    const randomSuffix = crypto.randomUUID().slice(0, 4);

    return `auto-role-${timestamp}-${randomSuffix}`;
  }
}
