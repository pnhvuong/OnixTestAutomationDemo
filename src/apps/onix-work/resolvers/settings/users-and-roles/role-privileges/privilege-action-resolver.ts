import { type PrivilegeGroupName } from '@onix-work/constants/settings/users-and-roles/role-privileges/privilege-group';
import {
  GROUP_ACTION_PRIVILEGES,
  type PrivilegeGroupWithActions,
} from '@onix-work/constants/settings/users-and-roles/role-privileges/privilege-group-actions';
import {
  GROUP_BOOLEAN_ACTION_PRIVILEGES,
  type BooleanActionPrivilegeNameByGroup,
  type PrivilegeGroupWithBooleanActions,
} from '@onix-work/constants/settings/users-and-roles/role-privileges/privilege-group-boolean-actions';

export class PrivilegeActionResolver {
  private constructor() {}

  public static getActionPrivilegesForGroup(groupName: PrivilegeGroupName): readonly string[] {
    if (!this.hasActionPrivileges(groupName)) {
      return [];
    }

    return Object.values(GROUP_ACTION_PRIVILEGES[groupName]);
  }

  public static hasActionPrivileges(
    groupName: PrivilegeGroupName,
  ): groupName is PrivilegeGroupWithActions {
    return groupName in GROUP_ACTION_PRIVILEGES;
  }

  public static getBooleanActionPrivilegesForGroup<TGroup extends PrivilegeGroupWithBooleanActions>(
    groupName: TGroup,
  ): readonly BooleanActionPrivilegeNameByGroup<TGroup>[] {
    return Object.values(
      GROUP_BOOLEAN_ACTION_PRIVILEGES[groupName],
    ) as unknown as readonly BooleanActionPrivilegeNameByGroup<TGroup>[];
  }
}
