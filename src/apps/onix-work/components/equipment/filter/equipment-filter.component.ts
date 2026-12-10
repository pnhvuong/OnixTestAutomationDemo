import { BaseComponent } from '@framework/ui/components/base.component';
import { TextMatcher } from '@framework/utils/text-matcher.util';
import {
  EquipmentDropdownFilterCriterion,
  EquipmentFilterCriterion,
  EquipmentTextFilterCriterion,
} from '@onix-work/constants/equipment/equipment-filter-criteria';
import { expect, Locator } from '@playwright/test';
import { EquipmentOwnershipFilterComponent } from './equipment-ownership-filter.component';

export class EquipmentFilterComponent extends BaseComponent {
  public static readonly LOCATOR = '#search-this-view-resizable-panel.oa-equipment-filter-panel';

  private get clearAllButton(): Locator {
    return this.component.locator('.oa-equipment-clear-filter');
  }

  private get closeButton(): Locator {
    return this.component.locator('.oa-equipment-close-filter');
  }

  private get totalItemCountLabel(): Locator {
    return this.component.locator('.oa-equipment-total-items');
  }

  private get applyButton(): Locator {
    return this.component.locator('.oa-equipment-apply-button');
  }

  private get selectCriteriaButton(): Locator {
    return this.component.locator('.oa-equipment-select-criteria-button');
  }

  private get filterArea(): Locator {
    return this.component.locator('.equipment-filter');
  }

  private get criteriaLabels(): Locator {
    return this.filterArea.locator('label');
  }

  public get ownership(): EquipmentOwnershipFilterComponent {
    return new EquipmentOwnershipFilterComponent(
      this.filterArea.locator(EquipmentOwnershipFilterComponent.LOCATOR),
    );
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilDisplayed();
    await expect(this.applyButton).toBeEnabled();
  }

  public async apply(): Promise<void> {
    await expect(this.applyButton).toBeEnabled();
    await this.applyButton.click();
  }

  public async clearAll(): Promise<void> {
    await this.clearAllButton.click();
  }

  public async close(): Promise<void> {
    await this.closeButton.click();
    await this.waitUntilHidden();
  }

  public async openCriteriaSelection(): Promise<void> {
    await this.selectCriteriaButton.click();
  }

  public async isCriterionPresent(criterion: EquipmentFilterCriterion): Promise<boolean> {
    return await this.getCriterionLabel(criterion).isVisible();
  }

  public async fillTextCriterion(
    criterion: EquipmentTextFilterCriterion,
    value: string,
  ): Promise<void> {
    const container = this.getCriterionContainer(criterion);
    await container.locator('input.ms-TextField-field').fill(value);
  }

  public async openDropdownCriterion(criterion: EquipmentDropdownFilterCriterion): Promise<void> {
    const container = this.getCriterionContainer(criterion);
    await container.locator("[role='combobox']").click();
  }

  public async getPresentCriteriaLabels(): Promise<string[]> {
    return (await this.criteriaLabels.allInnerTexts()).map((label) => label.trim()).filter(Boolean);
  }

  public async getTotalItemCount(): Promise<number> {
    const text = await this.totalItemCountLabel.innerText();
    const match = text.match(/\d+/);

    if (!match) {
      throw new Error(`Unable to parse total equipment item count from '${text}'.`);
    }

    return Number(match[0]);
  }

  private getCriterionContainer(
    criterion: EquipmentTextFilterCriterion | EquipmentDropdownFilterCriterion,
  ): Locator {
    return this.filterArea.locator(`[class*="oa-equipment-filter-${criterion.key}-"]`);
  }

  private getCriterionLabel(criterion: EquipmentFilterCriterion): Locator {
    return this.criteriaLabels.filter({
      hasText: TextMatcher.exactIgnoreCase(criterion.label),
    });
  }
}
