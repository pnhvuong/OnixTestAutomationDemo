import { BaseComponent } from '@framework/ui/components/base.component';
import { expect, Locator } from '@playwright/test';

export class SelectCriteriaPanelComponent extends BaseComponent {
  public static readonly LOCATOR = '.oa-equipment-selectCriteriaPanel';

  private get criteriaList(): Locator {
    return this.component.locator('.select-criteria-items-list');
  }

  private get addFieldButton(): Locator {
    return this.component.locator('.oa-equipment-selectCriteriaPanel-addAField');
  }

  private get emptyCriteriaItems(): Locator {
    return this.criteriaList
      .locator('.col-control .ms-Dropdown-titleIsPlaceHolder')
      .locator('xpath=ancestor::li[1]');
  }

  private get saveButton(): Locator {
    return this.component.locator('.onix-save-button');
  }

  private get cancelButton(): Locator {
    return this.component.locator('.select-criteria-panel-footer .onix-close-button');
  }

  private get closeIconButton(): Locator {
    return this.component.locator('.select-criteria-panel-header .onix-close-button');
  }

  public async waitUntilOpened(): Promise<void> {
    await this.waitUntilDisplayed();

    await expect(this.addFieldButton).toBeEnabled();
    await expect(this.saveButton).toBeVisible();
    await expect(this.saveButton).toBeEnabled();
  }

  public async addFieldAndOpenSelection(): Promise<void> {
    const addedItem = await this.addField();

    await addedItem.getByRole('combobox').click();
  }

  public async save(): Promise<void> {
    await this.saveButton.click();
    await this.waitUntilHidden();
  }

  public async cancel(): Promise<void> {
    await this.cancelButton.click();
    await this.waitUntilHidden();
  }

  public async close(): Promise<void> {
    await this.closeIconButton.click();
    await this.waitUntilHidden();
  }

  private async addField(): Promise<Locator> {
    await this.addFieldButton.click();

    const addedItem = this.emptyCriteriaItems.last();
    await expect(addedItem).toBeVisible();

    return addedItem;
  }
}
