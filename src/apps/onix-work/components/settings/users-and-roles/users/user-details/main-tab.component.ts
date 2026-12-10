import { BaseComponent } from '@framework/ui/components/base.component';
import { CustomDropdownComponent } from '@onix-work/components/common/custom-dropdown.component';
import { expect, Locator } from '@playwright/test';

export class MainTabComponent extends BaseComponent {
  public static readonly LOCATOR = '#tabUserDetailsMain';

  private get saveButton(): Locator {
    return this.component.locator('.user-details-actions button[onclick*="userDetailsSave()"]');
  }

  private get roleDropdown(): CustomDropdownComponent {
    return new CustomDropdownComponent(this.component.locator('#cbUserRole'));
  }

  private get licenseDropdown(): CustomDropdownComponent {
    return new CustomDropdownComponent(this.component.locator('#cbLicenseType'));
  }

  private get accountStatusDropdown(): CustomDropdownComponent {
    return new CustomDropdownComponent(this.component.locator('#ddAccountStatus'));
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilActive();
    await expect(this.saveButton).toBeEnabled();
  }

  public async saveChanges(): Promise<void> {
    await this.saveButton.click();
  }

  public async getSelectedRole(): Promise<string> {
    return this.roleDropdown.getCurrentValue();
  }

  public async getSelectedLicense(): Promise<string> {
    return this.licenseDropdown.getCurrentValue();
  }

  public async getSelectedAccountStatus(): Promise<string> {
    return this.accountStatusDropdown.getCurrentValue();
  }

  public async selectRole(roleName: string): Promise<boolean> {
    return await this.roleDropdown.selectOption(roleName);
  }

  public async selectLicense(license: string): Promise<boolean> {
    return await this.licenseDropdown.selectOption(license, 'contains');
  }

  public async selectAccountStatus(state: string): Promise<boolean> {
    return await this.accountStatusDropdown.selectOption(state);
  }
}
