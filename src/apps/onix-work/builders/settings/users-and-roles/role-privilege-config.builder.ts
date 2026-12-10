import { JobClassName } from '@onix-work/constants/job/job-class';
import { ACCESS_ACTION_PRIVILEGES } from '@onix-work/constants/settings/users-and-roles/role-privileges/actions/access-action-privilege';
import {
  ConfigurablePrivilegeGroupName,
  PRIVILEGE_GROUPS,
} from '@onix-work/constants/settings/users-and-roles/role-privileges/privilege-group';
import {
  BooleanActionPrivilegeNameByGroup,
  PrivilegeGroupWithBooleanActions,
} from '@onix-work/constants/settings/users-and-roles/role-privileges/privilege-group-boolean-actions';
import {
  ROLE_ACCESS_LEVELS,
  RoleAccessLevel,
} from '@onix-work/constants/settings/users-and-roles/role-privileges/role-access-level';
import { GroupAccessLevelConfig } from '@onix-work/models/settings/users-and-roles/role-privileges/group-access-level-config';
import { GroupActionPrivilegeConfig } from '@onix-work/models/settings/users-and-roles/role-privileges/group-action-privilege-config';
import { RolePrivilegeConfig } from '@onix-work/models/settings/users-and-roles/role-privileges/role-privilege-config';
import { PrivilegeActionResolver } from '@onix-work/resolvers/settings/users-and-roles/role-privileges/privilege-action-resolver';

type MutableActionPrivileges<TGroup extends PrivilegeGroupWithBooleanActions> = Partial<
  Record<BooleanActionPrivilegeNameByGroup<TGroup>, boolean>
>;

type MutableGroupActionPrivileges = {
  [TGroup in PrivilegeGroupWithBooleanActions]?: MutableActionPrivileges<TGroup>;
};

export class RolePrivilegeConfigBuilder {
  private readonly groupAccessLevels: GroupAccessLevelConfig = {};
  private readonly groupActionPrivileges: MutableGroupActionPrivileges = {};
  private defaultJobClass?: JobClassName;

  private constructor() {}

  public static create(): RolePrivilegeConfigBuilder {
    return new RolePrivilegeConfigBuilder();
  }

  public static from(config: RolePrivilegeConfig): RolePrivilegeConfigBuilder {
    const builder = new RolePrivilegeConfigBuilder();

    Object.assign(builder.groupAccessLevels, config.groupAccessLevels);

    for (const [groupName, actions] of Object.entries(config.groupActionPrivileges ?? {})) {
      builder.setGroupActionPrivileges(groupName as PrivilegeGroupWithBooleanActions, actions);
    }

    builder.defaultJobClass = config.defaultJobClass;

    return builder;
  }

  public withOnixWorkAccess(): this {
    return this.withActionPrivilege(
      PRIVILEGE_GROUPS.ACCESS,
      ACCESS_ACTION_PRIVILEGES.ONIX_WORK,
      true,
    );
  }

  public withGroupAccess(
    groupName: ConfigurablePrivilegeGroupName,
    accessLevel: RoleAccessLevel,
  ): this {
    this.groupAccessLevels[groupName] = accessLevel;

    return this;
  }

  public withFullAccess(groupName: ConfigurablePrivilegeGroupName): this {
    return this.withGroupAccess(groupName, ROLE_ACCESS_LEVELS.FULL);
  }

  public withReadOnly(groupName: ConfigurablePrivilegeGroupName): this {
    return this.withGroupAccess(groupName, ROLE_ACCESS_LEVELS.READ_ONLY);
  }

  public withNoAccess(groupName: ConfigurablePrivilegeGroupName): this {
    return this.withGroupAccess(groupName, ROLE_ACCESS_LEVELS.NO_ACCESS);
  }

  public withActionPrivilege<TGroup extends PrivilegeGroupWithBooleanActions>(
    groupName: TGroup,
    actionName: BooleanActionPrivilegeNameByGroup<TGroup>,
    enabled = true,
  ): this {
    const actions = this.getGroupActionPrivileges(groupName);

    actions[actionName] = enabled;

    return this;
  }

  public withAllActionPrivilegesEnabled<TGroup extends PrivilegeGroupWithBooleanActions>(
    groupName: TGroup,
  ): this {
    const actionNames = PrivilegeActionResolver.getBooleanActionPrivilegesForGroup(groupName);

    for (const actionName of actionNames) {
      this.withActionPrivilege(groupName, actionName, true);
    }

    return this;
  }

  public withOnlyActionPrivilegesEnabled<TGroup extends PrivilegeGroupWithBooleanActions>(
    groupName: TGroup,
    ...enabledActions: readonly BooleanActionPrivilegeNameByGroup<TGroup>[]
  ): this {
    const actionNames = PrivilegeActionResolver.getBooleanActionPrivilegesForGroup(groupName);

    const enabledSet = new Set(enabledActions);

    for (const actionName of actionNames) {
      this.withActionPrivilege(groupName, actionName, enabledSet.has(actionName));
    }

    return this;
  }

  public withAllActionPrivilegesEnabledExcept<TGroup extends PrivilegeGroupWithBooleanActions>(
    groupName: TGroup,
    ...excludedActions: readonly BooleanActionPrivilegeNameByGroup<TGroup>[]
  ): this {
    const actionNames = PrivilegeActionResolver.getBooleanActionPrivilegesForGroup(groupName);

    const excludedSet = new Set(excludedActions);

    for (const actionName of actionNames) {
      this.withActionPrivilege(groupName, actionName, !excludedSet.has(actionName));
    }

    return this;
  }

  public withDefaultJobClass(jobClassName: JobClassName): this {
    this.defaultJobClass = jobClassName;

    return this;
  }

  public build(): RolePrivilegeConfig {
    return {
      groupAccessLevels: {
        ...this.groupAccessLevels,
      },
      groupActionPrivileges: this.buildGroupActionPrivileges(),
      defaultJobClass: this.defaultJobClass,
    };
  }

  private getGroupActionPrivileges<TGroup extends PrivilegeGroupWithBooleanActions>(
    groupName: TGroup,
  ): MutableActionPrivileges<TGroup> {
    const existingActions = this.groupActionPrivileges[groupName];

    if (existingActions) {
      return existingActions;
    }

    const actions: MutableActionPrivileges<TGroup> = {};

    this.groupActionPrivileges[groupName] = actions;

    return actions;
  }

  private setGroupActionPrivileges<TGroup extends PrivilegeGroupWithBooleanActions>(
    groupName: TGroup,
    actions: MutableActionPrivileges<TGroup>,
  ): void {
    this.groupActionPrivileges[groupName] = {
      ...actions,
    };
  }

  private buildGroupActionPrivileges(): GroupActionPrivilegeConfig {
    const result: MutableGroupActionPrivileges = {};

    for (const [groupName, actions] of Object.entries(this.groupActionPrivileges)) {
      result[groupName as PrivilegeGroupWithBooleanActions] = {
        ...actions,
      };
    }

    return result as GroupActionPrivilegeConfig;
  }
}
