import { BaseComponent } from '@framework/ui/components/base.component';
import { TextMatcher } from '@framework/utils/text-matcher.util';
import { JOB_ACTION_PRIVILEGES } from '@onix-work/constants/settings/users-and-roles/role-privileges/actions/job-action-privilege';
import {
  ConfigurablePrivilegeGroupName,
  PRIVILEGE_GROUPS,
  PrivilegeGroupName,
} from '@onix-work/constants/settings/users-and-roles/role-privileges/privilege-group';
import {
  ROLE_ACCESS_LEVELS,
  RoleAccessLevel,
} from '@onix-work/constants/settings/users-and-roles/role-privileges/role-access-level';
import { expect, Locator } from '@playwright/test';

const ACCESS_LEVEL_ICON_NAME: Record<RoleAccessLevel, string> = {
  [ROLE_ACCESS_LEVELS.FULL]: 'done',
  [ROLE_ACCESS_LEVELS.NO_ACCESS]: 'close',
  [ROLE_ACCESS_LEVELS.READ_ONLY]: 'visibility',
};

export class RolesTableComponent extends BaseComponent {
  public static readonly LOCATOR = '#divRoleTable';

  private static readonly GROUP_VALUE_ATTRIBUTE_NAME = 'group-value';

  private readonly groupValueCache = new Map<PrivilegeGroupName, string>();

  private get roleNames(): Locator {
    return this.component.locator('.th__role-header .spn__header-role-name');
  }

  private get privilegeGroupRows(): Locator {
    return this.component.locator('tbody tr:has(th.th__role-grp)');
  }

  private get privilegeGroupCells(): Locator {
    return this.privilegeGroupRows.locator('th.th__role-grp');
  }

  public async getAllRoleNames(): Promise<string[]> {
    const roleNames = await this.roleNames.allInnerTexts();

    return roleNames.map((roleName) => roleName.trim());
  }

  public async hasRole(roleName: string): Promise<boolean> {
    const targetRole = this.roleNames.filter({
      hasText: TextMatcher.exactIgnoreCase(roleName),
    });
    return (await targetRole.count()) > 0;
  }

  public async getPrivilegeGroupAccessLevel(
    roleName: string,
    groupName: ConfigurablePrivilegeGroupName,
  ): Promise<RoleAccessLevel> {
    const roleCell = await this.findPrivilegeGroupRoleCell(roleName, groupName);

    const accessLevelIcon = roleCell.locator(
      '[role="group"] button[onclick*="btnSelectAccessValue"] ' +
        'span.material-icons-outlined:not(.sp__drp-arrow)',
    );

    const classAttribute = await accessLevelIcon.getAttribute('class');

    if (!classAttribute) {
      throw new Error(
        `Access level icon was not found for role '${roleName}' ` +
          `in privilege group '${groupName}'.`,
      );
    }

    if (classAttribute.includes('sp__icon-done')) {
      return ROLE_ACCESS_LEVELS.FULL;
    }

    if (classAttribute.includes('sp__icon-close')) {
      return ROLE_ACCESS_LEVELS.NO_ACCESS;
    }

    if (classAttribute.includes('sp__icon-visibility')) {
      return ROLE_ACCESS_LEVELS.READ_ONLY;
    }

    throw new Error(
      `Unable to determine access level for role '${roleName}' ` +
        `in privilege group '${groupName}'. ` +
        `Icon classes: '${classAttribute}'.`,
    );
  }

  public async setPrivilegeGroupAccessLevel(
    roleName: string,
    groupName: ConfigurablePrivilegeGroupName,
    accessLevel: RoleAccessLevel,
  ): Promise<void> {
    const roleCell = await this.findPrivilegeGroupRoleCell(roleName, groupName);

    const accessLevelToggleButton = roleCell.locator(
      '[role="group"] button[onclick*="btnSelectAccessValue"]',
    );

    await accessLevelToggleButton.click();

    const accessLevelDropdown = roleCell.locator('[role="group"] .ul__module-access');

    await expect(accessLevelDropdown).toBeVisible();

    const iconName = ACCESS_LEVEL_ICON_NAME[accessLevel];

    const accessLevelOption = accessLevelDropdown.locator(`li[icon-name="${iconName}"]`);

    await accessLevelOption.click();

    await expect(accessLevelDropdown).toBeHidden();
  }

  public async expandPrivilegeGroup(groupName: PrivilegeGroupName): Promise<void> {
    const groupCell = this.findPrivilegeGroupCellByName(groupName);

    const hasChild = (await groupCell.getAttribute('haschild'))?.toLowerCase() === 'true';

    if (!hasChild) {
      return;
    }

    const isCollapsed = (await groupCell.getAttribute('iscollapse'))?.toLowerCase() === 'true';

    if (!isCollapsed) {
      return;
    }

    await groupCell.click();

    await expect(groupCell).toHaveAttribute('iscollapse', 'false');
  }

  public async isActionPrivilegeEnabled(
    roleName: string,
    groupName: PrivilegeGroupName,
    actionName: string,
  ): Promise<boolean> {
    const checkbox = await this.findActionPrivilegeCheckbox(roleName, groupName, actionName);

    return checkbox.isChecked();
  }

  public async setActionPrivilegeState(
    roleName: string,
    groupName: PrivilegeGroupName,
    actionName: string,
    enabled: boolean,
  ): Promise<boolean> {
    const checkbox = await this.findActionPrivilegeCheckbox(roleName, groupName, actionName);

    const currentState = await checkbox.isChecked();

    if (currentState === enabled) {
      return false;
    }

    if (enabled) {
      await checkbox.check();
      await expect(checkbox).toBeChecked();
    } else {
      await checkbox.uncheck();
      await expect(checkbox).not.toBeChecked();
    }

    return true;
  }

  public async getSelectedAvailableJobClasses(roleName: string): Promise<string[]> {
    const cell = await this.getAvailableJobClassCell(roleName);

    const values = await cell.locator('select option:checked').allTextContents();

    return values.map((value) => value.trim());
  }

  public async setAvailableJobClassSelected(
    roleName: string,
    jobClassName: string,
    selected: boolean,
  ): Promise<boolean> {
    const dropdown = await this.getAvailableJobClassDropdown(roleName);

    await this.ensureAvailableJobClassDropdownOpen(dropdown);

    const option = this.findAvailableJobClassOption(dropdown, jobClassName);

    const checkbox = option.locator('input[type="checkbox"]');

    const currentState = await checkbox.isChecked();

    if (currentState === selected) {
      return false;
    }

    if (selected) {
      await checkbox.check();
    } else {
      await checkbox.uncheck();
    }

    return true;
  }

  public async getDefaultJobClass(roleName: string): Promise<string> {
    const select = await this.getDefaultJobClassSelect(roleName);

    return (await select.locator('option:checked').innerText()).trim();
  }

  public async selectDefaultJobClass(roleName: string, jobClassName: string): Promise<boolean> {
    const select = await this.getDefaultJobClassSelect(roleName);

    const currentValue = await this.getDefaultJobClass(roleName);

    if (TextMatcher.equalsIgnoreCase(currentValue, jobClassName)) {
      return false;
    }

    await select.selectOption({
      label: jobClassName,
    });

    return true;
  }

  private async findRoleColumnIndexByName(roleName: string): Promise<number> {
    const availableRoleNames = await this.getAllRoleNames();

    const roleColumnIndex = availableRoleNames.findIndex((name) =>
      TextMatcher.equalsIgnoreCase(name, roleName),
    );

    if (roleColumnIndex !== -1) {
      return roleColumnIndex;
    }

    const availableRolesText =
      availableRoleNames.length > 0
        ? availableRoleNames.map((name) => `- ${name}`).join('\n')
        : '- None';

    throw new Error(
      `Role '${roleName}' was not found in the roles table.\n` +
        `Available roles:\n${availableRolesText}`,
    );
  }

  private findPrivilegeGroupCellByName(groupName: PrivilegeGroupName): Locator {
    return this.privilegeGroupCells
      .locator('span.sp__role-module')
      .filter({
        hasText: TextMatcher.exactIgnoreCase(groupName),
      })
      .locator('..');
  }

  private findPrivilegeGroupRowByName(groupName: PrivilegeGroupName): Locator {
    return this.findPrivilegeGroupCellByName(groupName).locator('..');
  }

  private async getGroupValue(groupName: PrivilegeGroupName): Promise<string> {
    const cachedValue = this.groupValueCache.get(groupName);

    if (cachedValue) {
      return cachedValue;
    }

    const groupCell = this.findPrivilegeGroupCellByName(groupName);

    const groupValue = await groupCell.getAttribute(RolesTableComponent.GROUP_VALUE_ATTRIBUTE_NAME);
    if (!groupValue) {
      throw new Error(
        `Privilege group '${groupName}' is missing required attribute ` +
          `'${RolesTableComponent.GROUP_VALUE_ATTRIBUTE_NAME}'.`,
      );
    }

    this.groupValueCache.set(groupName, groupValue);

    return groupValue;
  }

  private async findPrivilegeGroupRoleCell(
    roleName: string,
    groupName: PrivilegeGroupName,
  ): Promise<Locator> {
    const roleColumnIndex = await this.findRoleColumnIndexByName(roleName);

    const privilegeGroupRow = this.findPrivilegeGroupRowByName(groupName);

    return privilegeGroupRow.locator('td').nth(roleColumnIndex);
  }

  private async findActionPrivilegeRowByName(
    groupName: PrivilegeGroupName,
    actionName: string,
  ): Promise<Locator> {
    const groupValue = await this.getGroupValue(groupName);

    const actionRows = this.component.locator(`tbody tr.tr__role-item[role-group="${groupValue}"]`);

    const count = await actionRows.count();

    for (let index = 0; index < count; index++) {
      const actionRow = actionRows.nth(index);

      const actualActionName = await actionRow.locator('th .sp__sub-ur-module').innerText();

      if (TextMatcher.equalsIgnoreCase(actualActionName, actionName)) {
        return actionRow;
      }
    }

    const availableActionNames = await actionRows.locator('th .sp__sub-ur-module').allInnerTexts();

    const availableActionsText =
      availableActionNames.length > 0
        ? availableActionNames.map((name) => `- ${name.trim()}`).join('\n')
        : '- None';

    throw new Error(
      `Action privilege '${actionName}' was not found in privilege group '${groupName}'.\n` +
        `Available actions:\n${availableActionsText}`,
    );
  }

  private async findActionPrivilegeCell(
    roleName: string,
    groupName: PrivilegeGroupName,
    actionName: string,
  ): Promise<Locator> {
    const roleColumnIndex = await this.findRoleColumnIndexByName(roleName);

    const actionRow = this.findActionPrivilegeRowByName(groupName, actionName);

    return (await actionRow).locator('td').nth(roleColumnIndex);
  }

  private async findActionPrivilegeCheckbox(
    roleName: string,
    groupName: PrivilegeGroupName,
    actionName: string,
  ): Promise<Locator> {
    const actionCell = await this.findActionPrivilegeCell(roleName, groupName, actionName);

    const checkbox = actionCell.locator('input[type="checkbox"]');

    if ((await checkbox.count()) > 0) {
      return checkbox;
    }

    throw new Error(
      `Privilege checkbox was not found for role '${roleName}', ` +
        `group '${groupName}', action '${actionName}'.`,
    );
  }

  private async getAvailableJobClassCell(roleName: string): Promise<Locator> {
    return await this.findActionPrivilegeCell(
      roleName,
      PRIVILEGE_GROUPS.JOB,
      JOB_ACTION_PRIVILEGES.AVAILABLE_JOB_CLASS,
    );
  }

  private async getAvailableJobClassDropdown(roleName: string): Promise<Locator> {
    const cell = await this.getAvailableJobClassCell(roleName);

    return cell.locator('.ms-options-wrap');
  }

  private findAvailableJobClassOption(dropdown: Locator, jobClassName: string): Locator {
    return dropdown.locator('li').filter({
      hasText: TextMatcher.exactIgnoreCase(jobClassName),
    });
  }

  private async ensureAvailableJobClassDropdownOpen(dropdown: Locator): Promise<void> {
    const menu = dropdown.locator('.ms-options');

    if (await menu.isVisible()) {
      return;
    }

    await dropdown.locator('button').click();

    await expect(menu).toBeVisible();
  }

  private async getDefaultJobClassSelect(roleName: string): Promise<Locator> {
    const cell = await this.findActionPrivilegeCell(
      roleName,
      PRIVILEGE_GROUPS.JOB,
      JOB_ACTION_PRIVILEGES.DEFAULT_JOB_CLASS,
    );

    return cell.locator('select.drp__default--job-class');
  }
}
