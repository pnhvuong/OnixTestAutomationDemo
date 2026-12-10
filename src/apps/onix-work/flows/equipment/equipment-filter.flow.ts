import { BaseFlow } from '@framework/core/base.flow';
import { FilterFieldsPanelComponent } from '@onix-work/components/equipment/filter/filter-fields-panel.component';
import { SelectCriteriaPanelComponent } from '@onix-work/components/equipment/filter/select-criteria-panel.component';
import {
  EQUIPMENT_FILTER_CRITERIA,
  EquipmentFilterCriterion,
} from '@onix-work/constants/equipment/equipment-filter-criteria';
import { EquipmentPage } from '@onix-work/pages/equipment.page';
import { Page, expect, test } from '@playwright/test';

export class EquipmentFilterFlow extends BaseFlow {
  private readonly equipmentPage: EquipmentPage;
  private readonly selectCriteriaPanel: SelectCriteriaPanelComponent;
  private readonly filterFieldsPanel: FilterFieldsPanelComponent;

  constructor(page: Page) {
    super(page);

    this.equipmentPage = new EquipmentPage(page);

    this.selectCriteriaPanel = new SelectCriteriaPanelComponent(
      page.locator(SelectCriteriaPanelComponent.LOCATOR),
    );

    this.filterFieldsPanel = new FilterFieldsPanelComponent(
      page.locator(FilterFieldsPanelComponent.LOCATOR),
    );
  }

  public async filterByGlobalId(globalId: string): Promise<void> {
    await test.step(`Filter equipment by Global ID '${globalId}'`, async () => {
      const criterion = EQUIPMENT_FILTER_CRITERIA.GLOBAL_ID;

      await this.ensureFilterPanelOpen();
      await this.ensureCriterionPresent(criterion);

      const filter = this.equipmentPage.filter;
      await filter.fillTextCriterion(criterion, globalId);

      await filter.apply();
      await this.equipmentPage.waitForLoadingToFinish();
    });
  }

  private async ensureFilterPanelOpen(): Promise<void> {
    if (!(await this.equipmentPage.isFilterPanelOpen())) {
      await this.equipmentPage.openFilterPanel();
    }

    await this.equipmentPage.filter.waitUntilLoaded();
  }

  private async ensureCriterionPresent(criterion: EquipmentFilterCriterion): Promise<void> {
    const filter = this.equipmentPage.filter;

    if (await filter.isCriterionPresent(criterion)) {
      return;
    }

    await filter.openCriteriaSelection();
    await this.selectCriteriaPanel.waitUntilOpened();
    await this.selectCriteriaPanel.addFieldAndOpenSelection();

    await this.filterFieldsPanel.waitUntilOpened();
    await this.filterFieldsPanel.selectFieldByName(criterion.label);
    await this.filterFieldsPanel.waitUntilHidden();

    await this.selectCriteriaPanel.save();
    await this.selectCriteriaPanel.waitUntilHidden();

    await expect.poll(() => filter.isCriterionPresent(criterion)).toBe(true);
  }
}
