import { TextMatcher } from '@framework/utils/text-matcher.util';
import { CreatedRole } from '@onix-work/api/internal/models/user-role/created-role.model';
import { JobClassName } from '@onix-work/constants/job/job-class';

import { UserRoleInternalApiService } from '@onix-work/api/internal/services/user-role-internal-api.service';
import { AUTOMATION_BASE_ROLE_NAME } from '@onix-work/constants/settings/users-and-roles/role';
import {
  CONFIGURABLE_PRIVILEGE_GROUPS,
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
import { UserAccountStatus } from '@onix-work/constants/settings/users-and-roles/user-account-status';
import { UserLicenseType } from '@onix-work/constants/settings/users-and-roles/user-license-type';
import { GroupActionPrivilegeConfig } from '@onix-work/models/settings/users-and-roles/role-privileges/group-action-privilege-config';
import { JobClassPrivilegeConfig } from '@onix-work/models/settings/users-and-roles/role-privileges/job-class-privilege-config';
import { RolePrivilegeConfig } from '@onix-work/models/settings/users-and-roles/role-privileges/role-privilege-config';
import { UserRolePrivilegeConfig } from '@onix-work/models/settings/users-and-roles/role-privileges/user-role-privilege-config';
import { UserRolePrivilegeSetupContext } from '@onix-work/models/settings/users-and-roles/role-privileges/user-role-privilege-setup-context';
import { SettingsUsersAndRolesPage } from '@onix-work/pages/settings/settings-users-and-roles.page';
import { PrivilegeActionResolver } from '@onix-work/resolvers/settings/users-and-roles/role-privileges/privilege-action-resolver';
import { Page, test } from '@playwright/test';
import { CompanyReference } from '@shared/models/company/company-reference';
import { randomUUID } from 'crypto';
import { BaseFlow } from '../../../../framework/core/base.flow';
import { SwitchOrganizationFlow } from '../switch-organization.flow';

export class UserRoleConfigurationFlow extends BaseFlow {
  private readonly setupContexts: UserRolePrivilegeSetupContext[] = [];
  private readonly originalUserRoles = new Map<string, string>();

  private readonly usersAndRolesPage: SettingsUsersAndRolesPage;
  private readonly switchOrganizationFlow: SwitchOrganizationFlow;
  private readonly userRoleService: UserRoleInternalApiService;

  constructor(
    page: Page,
    switchOrganizationFlow: SwitchOrganizationFlow,
    userRoleService: UserRoleInternalApiService,
  ) {
    super(page);
    this.usersAndRolesPage = new SettingsUsersAndRolesPage(page);
    this.userRoleService = userRoleService;
    this.switchOrganizationFlow = switchOrganizationFlow;
  }

  public async createTestRole(company: CompanyReference, roleName?: string): Promise<CreatedRole> {
    return test.step(`Create test role in '${company.name}'`, async () => {
      const name = roleName ?? generateTestRoleName();

      await this.switchOrganizationFlow.ensureCurrentOrganization(company);

      return this.userRoleService.createRole(name);
    });
  }

  public async configureUserRolePrivilege(
    company: CompanyReference,
    config: UserRolePrivilegeConfig,
  ): Promise<CreatedRole> {
    return await test.step(`Setup user role privileges in '${company.name}'`, async () => {
      this.validateRolePrivileges(config.rolePrivileges);

      const createdRole = await this.createTestRole(company, config.roleName);

      await this.switchOrganizationFlow.ensureCurrentOrganization(company);

      this.setupContexts.push({
        company,
        userEmail: config.userEmail,
        createdRole,
      });

      await this.usersAndRolesPage.navigateTo();

      await this.setupRolePrivileges(createdRole.name, config.rolePrivileges);

      await this.configureUserPrivilege(
        company,
        config.userEmail,
        createdRole.name,
        config.license,
        config.accountStatus,
      );

      return createdRole;
    });
  }

  public async configureExistingRolePrivilege(
    company: CompanyReference,
    role: CreatedRole,
    config: UserRolePrivilegeConfig,
  ): Promise<void> {
    await test.step(`Configure existing role '${role.name}' in '${company.name}'`, async () => {
      this.validateRolePrivileges(config.rolePrivileges);

      await this.switchOrganizationFlow.ensureCurrentOrganization(company);

      await this.usersAndRolesPage.navigateTo();

      await this.setupRolePrivileges(role.name, config.rolePrivileges);

      await this.configureUserPrivilege(
        company,
        config.userEmail,
        role.name,
        config.license,
        config.accountStatus,
      );
    });
  }

  public async deleteTestRole(
    company: CompanyReference,
    role: CreatedRole,
    userEmail: string,
  ): Promise<void> {
    await test.step(`Delete temporary role '${role.name}' in '${company.name}'`, async () => {
      await this.restoreUserAndDeleteRole(company, userEmail, role);
    });
  }

  public async cleanup(): Promise<void> {
    const errors: unknown[] = [];

    for (let index = this.setupContexts.length - 1; index >= 0; index--) {
      const context = this.setupContexts[index];

      try {
        await test.step(`Clean up temporary role '${context.createdRole.name}' in '${context.company.name}'`, async () => {
          await this.cleanupSetupContext(context);
        });

        this.setupContexts.splice(index, 1);
      } catch (error) {
        errors.push(error);
      }
    }

    if (errors.length > 0) {
      throw new AggregateError(errors, 'Failed to clean up one or more temporary roles.');
    }
  }

  private validateRolePrivileges(rolePrivileges: RolePrivilegeConfig): void {
    const { groupAccessLevels, defaultJobClass } = rolePrivileges;

    if (defaultJobClass && groupAccessLevels[PRIVILEGE_GROUPS.JOB] !== ROLE_ACCESS_LEVELS.FULL) {
      throw new Error(
        `Default job class '${defaultJobClass}' can only be configured ` +
          `when the Job privilege group has Full access.`,
      );
    }
  }

  private async setupRolePrivileges(
    roleName: string,
    rolePrivileges: RolePrivilegeConfig,
  ): Promise<void> {
    await test.step(`Configure privileges for role '${roleName}'`, async () => {
      const { groupAccessLevels, groupActionPrivileges, defaultJobClass } = rolePrivileges;

      await this.usersAndRolesPage.reloadRolesTab();
      await this.usersAndRolesPage.waitForLoadingToFinish();

      await this.configureAccessActionPrivileges(roleName, groupActionPrivileges);

      for (const groupName of CONFIGURABLE_PRIVILEGE_GROUPS) {
        const expectedAccessLevel = groupAccessLevels[groupName];

        if (expectedAccessLevel === undefined) {
          continue;
        }

        await this.configurePrivilegeGroupAccessLevel(roleName, groupName, expectedAccessLevel);

        if (expectedAccessLevel !== ROLE_ACCESS_LEVELS.FULL) {
          continue;
        }

        if (!PrivilegeActionResolver.hasActionPrivileges(groupName)) {
          continue;
        }

        await this.configureGroupActionPrivileges(
          roleName,
          groupName,
          groupActionPrivileges?.[groupName] ?? {},
        );
      }

      if (defaultJobClass) {
        await this.configureDefaultJobClass(roleName, defaultJobClass);
      }
    });
  }

  private async configureAccessActionPrivileges(
    roleName: string,
    groupActionPrivileges?: GroupActionPrivilegeConfig,
  ): Promise<void> {
    const accessActionPrivileges = groupActionPrivileges?.[PRIVILEGE_GROUPS.ACCESS];

    if (!accessActionPrivileges) {
      return;
    }
    await this.configureGroupActionPrivileges(
      roleName,
      PRIVILEGE_GROUPS.ACCESS,
      accessActionPrivileges,
    );
  }

  private async configurePrivilegeGroupAccessLevel(
    roleName: string,
    groupName: ConfigurablePrivilegeGroupName,
    expectedAccessLevel: RoleAccessLevel,
  ): Promise<void> {
    const rolesTab = this.usersAndRolesPage.rolesTab;

    const currentAccessLevel = await rolesTab.getPrivilegeGroupAccessLevel(roleName, groupName);

    if (currentAccessLevel === expectedAccessLevel) {
      return;
    }

    await rolesTab.setPrivilegeGroupAccessLevel(roleName, groupName, expectedAccessLevel);

    await this.usersAndRolesPage.waitForLoadingToFinish();
  }

  private async configureGroupActionPrivileges<TGroup extends PrivilegeGroupWithBooleanActions>(
    roleName: string,
    groupName: TGroup,
    configuredActions: Partial<Record<BooleanActionPrivilegeNameByGroup<TGroup>, boolean>>,
  ): Promise<void> {
    const rolesTab = this.usersAndRolesPage.rolesTab;

    await rolesTab.expandPrivilegeGroup(groupName);

    const actionNames = PrivilegeActionResolver.getBooleanActionPrivilegesForGroup(groupName);

    for (const actionName of actionNames) {
      const expectedEnabled = configuredActions[actionName] ?? false;

      const changed = await rolesTab.setActionPrivilegeState(
        roleName,
        groupName,
        actionName,
        expectedEnabled,
      );

      if (changed) {
        await this.usersAndRolesPage.waitForLoadingToFinish();
      }
    }
  }

  private async configureJobClassPrivileges(
    roleName: string,
    config?: JobClassPrivilegeConfig,
  ): Promise<void> {
    if (!config) {
      return;
    }

    const { availableJobClasses, defaultJobClass } = config;

    if (availableJobClasses) {
      if (defaultJobClass && !availableJobClasses.includes(defaultJobClass)) {
        throw new Error(
          `Default job class '${defaultJobClass}' must be included in Available job classes.`,
        );
      }

      await this.configureAvailableJobClasses(roleName, availableJobClasses);
    }

    if (defaultJobClass) {
      await this.configureDefaultJobClass(roleName, defaultJobClass);
    }
  }

  private async configureAvailableJobClasses(
    roleName: string,
    expectedJobClasses: readonly JobClassName[],
  ): Promise<void> {
    if (expectedJobClasses.length === 0) {
      throw new Error('At least one Available job class must be configured.');
    }

    const rolesTab = this.usersAndRolesPage.rolesTab;

    const currentJobClasses = await rolesTab.getSelectedAvailableJobClasses(roleName);

    const expected = new Set<string>(expectedJobClasses);
    const current = new Set(currentJobClasses);

    const toEnable = expectedJobClasses.filter((jobClass) => !current.has(jobClass));

    const toDisable = currentJobClasses.filter((jobClass) => !expected.has(jobClass));

    for (const jobClass of toEnable) {
      const changed = await rolesTab.setAvailableJobClassSelected(roleName, jobClass, true);

      if (changed) {
        await this.usersAndRolesPage.waitForLoadingToFinish();
      }
    }

    for (const jobClass of toDisable) {
      const changed = await rolesTab.setAvailableJobClassSelected(roleName, jobClass, false);

      if (changed) {
        await this.usersAndRolesPage.waitForLoadingToFinish();
      }
    }
  }

  private async configureDefaultJobClass(
    roleName: string,
    expectedJobClass: JobClassName,
  ): Promise<void> {
    const rolesTab = this.usersAndRolesPage.rolesTab;

    const availableJobClasses = await rolesTab.getSelectedAvailableJobClasses(roleName);

    const isAvailable = availableJobClasses.some((jobClass) =>
      TextMatcher.equalsIgnoreCase(jobClass, expectedJobClass),
    );

    if (!isAvailable) {
      const changed = await rolesTab.setAvailableJobClassSelected(roleName, expectedJobClass, true);

      if (changed) {
        await this.usersAndRolesPage.waitForLoadingToFinish();
      }
    }

    const defaultChanged = await rolesTab.selectDefaultJobClass(roleName, expectedJobClass);

    if (defaultChanged) {
      await this.usersAndRolesPage.waitForLoadingToFinish();
    }
  }

  private async configureUserPrivilege(
    company: CompanyReference,
    email: string,
    roleName: string,
    license: UserLicenseType,
    accountStatus: UserAccountStatus,
  ): Promise<void> {
    await test.step(`Configure user '${email}': role=${roleName}, license=${license}, status=${accountStatus}`, async () => {
      await this.usersAndRolesPage.openUsersTab();

      await this.findAndOpenUserDetails(email);

      const userDetailsPanel = this.usersAndRolesPage.userDetailsPanel;

      const userKey = getUserRoleKey(company, email);

      if (!this.originalUserRoles.has(userKey)) {
        this.originalUserRoles.set(userKey, await userDetailsPanel.getSelectedRole());
      }

      const roleChanged = await userDetailsPanel.selectRole(roleName);
      const licenseChanged = await this.updateLicense(license);
      const statusChanged = await userDetailsPanel.selectAccountStatus(accountStatus);

      if (!roleChanged && !licenseChanged && !statusChanged) {
        return;
      }

      await this.saveUserMainChanges();
    });
  }

  private async findAndOpenUserDetails(email: string): Promise<void> {
    const usersTab = this.usersAndRolesPage.usersTab;

    await usersTab.searchUserByEmail(email);
    await this.usersAndRolesPage.waitForLoadingToFinish();

    await usersTab.openUserDetails(email);
    await this.usersAndRolesPage.waitForLoadingToFinish();
    await this.usersAndRolesPage.userDetailsPanel.waitUntilDisplayed();
  }

  private async updateLicense(license: string): Promise<boolean> {
    const userDetailsPanel = this.usersAndRolesPage.userDetailsPanel;

    const changed = await userDetailsPanel.selectLicense(license);

    if (!changed) {
      return false;
    }

    if (license === UserLicenseType.ONIX_PICK_AND_PACK_USER) {
      const dialog = this.usersAndRolesPage.legacyDialog;

      await dialog.waitUntilDisplayed();
      await dialog.confirm();
    }

    return true;
  }

  private async saveUserMainChanges(): Promise<void> {
    const panel = this.usersAndRolesPage.userDetailsPanel;

    await panel.saveMainChanges();
    await panel.waitUntilHidden();
    await this.usersAndRolesPage.waitForLoadingToFinish();
  }

  private async cleanupSetupContext(context: UserRolePrivilegeSetupContext): Promise<void> {
    await this.restoreUserAndDeleteRole(context.company, context.userEmail, context.createdRole);
  }

  private async restoreUserAndDeleteRole(
    company: CompanyReference,
    email: string,
    role: CreatedRole,
  ): Promise<void> {
    await this.switchOrganizationFlow.ensureCurrentOrganization(company);

    let restoreError: unknown;

    try {
      await this.restoreOriginalUserRole(company, email);
    } catch (error) {
      restoreError = error;
    }

    try {
      await this.userRoleService.deleteRole(role);
    } catch (deleteError) {
      if (restoreError === undefined) {
        throw deleteError;
      }

      throw new AggregateError(
        [restoreError, deleteError],
        `Failed to restore user '${email}' and delete temporary role '${role.name}' (id ${role.id}).`,
      );
    }

    if (restoreError !== undefined) {
      throw restoreError;
    }
  }

  private async restoreOriginalUserRole(company: CompanyReference, email: string): Promise<void> {
    const userKey = getUserRoleKey(company, email);
    const originalRole = this.originalUserRoles.get(userKey);

    if (originalRole === undefined) {
      return;
    }

    const candidates = [originalRole, AUTOMATION_BASE_ROLE_NAME].filter(
      (roleName, index, all) =>
        roleName !== '' && !isTestRoleName(roleName) && all.indexOf(roleName) === index,
    );

    const errors: unknown[] = [];

    for (const roleName of candidates) {
      try {
        await test.step(`Restore user '${email}' to role '${roleName}'`, async () => {
          await this.restoreUserRole(email, roleName);
        });

        this.originalUserRoles.delete(userKey);

        return;
      } catch (error) {
        errors.push(error);
      }
    }

    throw new AggregateError(
      errors,
      `Failed to restore user '${email}' to any of: ${candidates.join(', ')}.`,
    );
  }

  private async restoreUserRole(email: string, roleName: string): Promise<void> {
    await this.usersAndRolesPage.navigateTo();
    await this.usersAndRolesPage.openUsersTab();

    await this.findAndOpenUserDetails(email);

    const panel = this.usersAndRolesPage.userDetailsPanel;

    const changed = await panel.selectRole(roleName);

    if (!changed) {
      return;
    }

    await this.saveUserMainChanges();
  }
}

function generateTestRoleName(): string {
  const now = new Date();

  const timestamp = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
    '-',
    String(now.getHours()).padStart(2, '0'),
    String(now.getMinutes()).padStart(2, '0'),
    String(now.getSeconds()).padStart(2, '0'),
  ].join('');

  return `auto-role-${timestamp}-${randomUUID().slice(0, 8)}`;
}

function isTestRoleName(roleName: string): boolean {
  return /^auto-role-\d{8}-\d{6}-[0-9a-f]{8}$/i.test(roleName.trim());
}

function getUserRoleKey(company: CompanyReference, email: string): string {
  return `${company.id}:${email.trim().toLowerCase()}`;
}
