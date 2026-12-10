import { RolePrivilegeConfigBuilder } from '@onix-work/builders/settings/users-and-roles/role-privilege-config.builder';
import { JobClassName } from '@onix-work/constants/job/job-class';
import { EQUIPMENT_ACTION_PRIVILEGES } from '@onix-work/constants/settings/users-and-roles/role-privileges/actions/equipment-action-privilege';
import { PRIVILEGE_GROUPS } from '@onix-work/constants/settings/users-and-roles/role-privileges/privilege-group';
import { RolePrivilegeConfig } from '@onix-work/models/settings/users-and-roles/role-privileges/role-privilege-config';

export class RolePrivilegesFactory {
  private constructor() {}

  public static equipmentReadOnly(): RolePrivilegeConfig {
    return RolePrivilegeConfigBuilder.create()
      .withOnixWorkAccess()
      .withReadOnly(PRIVILEGE_GROUPS.EQUIPMENT)
      .build();
  }

  public static equipmentFullAccess(): RolePrivilegeConfig {
    return RolePrivilegeConfigBuilder.create()
      .withOnixWorkAccess()
      .withFullAccess(PRIVILEGE_GROUPS.EQUIPMENT)
      .withAllActionPrivilegesEnabled(PRIVILEGE_GROUPS.EQUIPMENT)
      .build();
  }

  public static equipmentFullAccessWithCreateNewEditRemainingOnly(): RolePrivilegeConfig {
    return RolePrivilegeConfigBuilder.create()
      .withOnixWorkAccess()
      .withFullAccess(PRIVILEGE_GROUPS.EQUIPMENT)
      .withOnlyActionPrivilegesEnabled(
        PRIVILEGE_GROUPS.EQUIPMENT,
        EQUIPMENT_ACTION_PRIVILEGES.CREATE_NEW_EDIT_ALL_REMAINING,
      )
      .build();
  }

  public static equipmentAndJobFullAccess(defaultJobClass?: JobClassName): RolePrivilegeConfig {
    const builder = RolePrivilegeConfigBuilder.create()
      .withOnixWorkAccess()
      .withFullAccess(PRIVILEGE_GROUPS.EQUIPMENT)
      .withAllActionPrivilegesEnabled(PRIVILEGE_GROUPS.EQUIPMENT)
      .withFullAccess(PRIVILEGE_GROUPS.JOB)
      .withAllActionPrivilegesEnabled(PRIVILEGE_GROUPS.JOB);

    if (defaultJobClass) {
      builder.withDefaultJobClass(defaultJobClass);
    }

    return builder.build();
  }
}
