import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class AddNewRoleDialogComponent extends BaseComponent {
  public static readonly LOCATOR = '[aria-describedby="dialogAddNewRole"]';

  private get roleNameInput(): Locator {
    return this.component.locator('#txtRoleName');
  }

  private get okButton(): Locator {
    return this.component.locator('#btnAddNewRole');
  }

  public async waitUntilOpened(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.roleNameInput).toBeVisible();
    await expect(this.okButton).toBeEnabled();
  }

  public async fillRoleName(roleName: string) {
    await this.roleNameInput.fill(roleName);
  }

  public async submit(): Promise<void> {
    await this.okButton.click();
  }
}
