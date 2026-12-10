import { BaseComponent } from '@framework/ui/components/base.component';

import { JobClassName } from '@onix-work/constants/job/job-class';
import {
  ConfigurablePrivilegeGroupName,
  PrivilegeGroupName,
} from '@onix-work/constants/settings/users-and-roles/role-privileges/privilege-group';
import { RoleAccessLevel } from '@onix-work/constants/settings/users-and-roles/role-privileges/role-access-level';
import { expect, Locator } from '@playwright/test';
import { RolesTableComponent } from './roles-table.component';

export class RolesTabComponent extends BaseComponent {
  public static readonly LOCATOR = '#tabRoles';

  private get emptyState(): Locator {
    return this.component.locator('#divEmptyStateContainer');
  }

  private get addNewRoleButton(): Locator {
    return this.component.locator('button[onclick="CompanyRole.openAddNewRoleDialog()"]');
  }

  private get collapseAllButton(): Locator {
    return this.component.locator('button[onclick="toggleAllRoleModule(false)"]');
  }

  private get expandAllButton(): Locator {
    return this.component.locator('button[onclick="toggleAllRoleModule(true)"]');
  }

  private get rolesTable(): RolesTableComponent {
    return new RolesTableComponent(this.component.locator(RolesTableComponent.LOCATOR));
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilActive();

    await expect
      .poll(
        async () => (await this.emptyState.isVisible()) || (await this.rolesTable.isDisplayed()),
        {
          message: 'Roles tab did not reach a valid loaded state.',
        },
      )
      .toBeTruthy();
  }

  public async isEmptyStateDisplayed(): Promise<boolean> {
    return this.emptyState.isVisible();
  }

  public async clickAddNewRoleButton(): Promise<void> {
    await this.addNewRoleButton.click();
  }

  public async collapseAllGroups(): Promise<void> {
    await this.collapseAllButton.click();
  }

  public async expandAllGroups(): Promise<void> {
    await this.expandAllButton.click();
  }

  public async getAllRoleNames(): Promise<string[]> {
    return this.rolesTable.getAllRoleNames();
  }

  public async hasRole(roleName: string): Promise<boolean> {
    return this.rolesTable.hasRole(roleName);
  }

  public async getPrivilegeGroupAccessLevel(
    roleName: string,
    groupName: ConfigurablePrivilegeGroupName,
  ): Promise<RoleAccessLevel> {
    return this.rolesTable.getPrivilegeGroupAccessLevel(roleName, groupName);
  }

  public async setPrivilegeGroupAccessLevel(
    roleName: string,
    groupName: ConfigurablePrivilegeGroupName,
    accessLevel: RoleAccessLevel,
  ): Promise<void> {
    await this.rolesTable.setPrivilegeGroupAccessLevel(roleName, groupName, accessLevel);
  }

  public async expandPrivilegeGroup(groupName: PrivilegeGroupName): Promise<void> {
    await this.rolesTable.expandPrivilegeGroup(groupName);
  }

  public async isActionPrivilegeEnabled(
    roleName: string,
    groupName: PrivilegeGroupName,
    actionName: string,
  ): Promise<boolean> {
    return this.rolesTable.isActionPrivilegeEnabled(roleName, groupName, actionName);
  }

  public async setActionPrivilegeState(
    roleName: string,
    groupName: PrivilegeGroupName,
    actionName: string,
    enabled: boolean,
  ): Promise<boolean> {
    return this.rolesTable.setActionPrivilegeState(roleName, groupName, actionName, enabled);
  }

  public async getSelectedAvailableJobClasses(roleName: string): Promise<string[]> {
    return this.rolesTable.getSelectedAvailableJobClasses(roleName);
  }

  public async setAvailableJobClassSelected(
    roleName: string,
    jobClassName: string,
    selected: boolean,
  ): Promise<boolean> {
    return this.rolesTable.setAvailableJobClassSelected(roleName, jobClassName, selected);
  }

  public async getDefaultJobClass(roleName: string): Promise<string> {
    return this.rolesTable.getDefaultJobClass(roleName);
  }

  public async selectDefaultJobClass(
    roleName: string,
    jobClassName: JobClassName,
  ): Promise<boolean> {
    return this.rolesTable.selectDefaultJobClass(roleName, jobClassName);
  }
}
