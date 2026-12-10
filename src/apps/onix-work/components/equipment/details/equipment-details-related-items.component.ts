import { BaseComponent } from '@framework/ui/components/base.component';
import { EquipmentRelatedItemType } from '@onix-work/models/equipment/details/equipment-details-related-item-type.enum';
import { EquipmentRelatedItemsSnapshot } from '@onix-work/models/equipment/details/equipment-details-related-items-snapshot';
import {
  EquipmentRelationship,
  EquipmentRelationshipType,
} from '@onix-work/models/equipment/details/equipment-relationship';
import { Locator } from '@playwright/test';

const RELATED_ITEM_SELECTORS: Record<EquipmentRelatedItemType, string> = {
  [EquipmentRelatedItemType.JOBS]: '.oa-equipment-detail-content-relatedRow-showJobs-button',

  [EquipmentRelatedItemType.ISSUES]: '.oa-equipment-detail-content-relatedRow-showIssues-button',

  [EquipmentRelatedItemType.DOCUMENTS]:
    '.oa-equipment-detail-content-relatedRow-showDocuments-button',

  [EquipmentRelatedItemType.PICTURES]:
    '.oa-equipment-detail-content-relatedRow-showPictures-button',

  [EquipmentRelatedItemType.COMPETENCY_REQUIREMENTS]:
    '.oa-equipment-detail-content-relatedRow-showRequirements-button',

  [EquipmentRelatedItemType.MAIN_SUB_EQUIPMENT]:
    '.oa-equipment-detail-content-relatedRow-showMainEquips-button',

  [EquipmentRelatedItemType.MAPS]: '.oa-equipment-detail-content-relatedRow-showMaps-button',
};

export class EquipmentDetailsRelatedItemsComponent extends BaseComponent {
  public static readonly LOCATOR = '.related-rows';

  private get mainSubEquipmentButton(): Locator {
    return this.component.locator('.oa-equipment-detail-content-relatedRow-showMainEquips-button');
  }

  private getItem(type: EquipmentRelatedItemType): Locator {
    return this.component.locator(RELATED_ITEM_SELECTORS[type]);
  }

  public async getItemCount(type: EquipmentRelatedItemType): Promise<number> {
    const text = await this.getItem(type).innerText();

    return this.parseCount(text);
  }

  public async getEquipmentRelationship(): Promise<EquipmentRelationship> {
    const text = (await this.mainSubEquipmentButton.innerText()).trim();

    const count = this.parseCount(text);

    if (text.startsWith('Main/sub equipment')) {
      return {
        type: EquipmentRelationshipType.NONE,
        count,
      };
    }

    if (text.startsWith('Main equipment')) {
      return {
        type: EquipmentRelationshipType.SUB,
        count,
      };
    }

    if (text.startsWith('Sub equipment')) {
      return {
        type: EquipmentRelationshipType.MAIN,
        count,
      };
    }

    throw new Error(`Unknown equipment relationship state: '${text}'.`);
  }

  public async getSnapshot(): Promise<EquipmentRelatedItemsSnapshot> {
    const [jobs, issues, documents, pictures, competencyRequirements, maps, relationship] =
      await Promise.all([
        this.getItemCount(EquipmentRelatedItemType.JOBS),
        this.getItemCount(EquipmentRelatedItemType.ISSUES),
        this.getItemCount(EquipmentRelatedItemType.DOCUMENTS),
        this.getItemCount(EquipmentRelatedItemType.PICTURES),
        this.getItemCount(EquipmentRelatedItemType.COMPETENCY_REQUIREMENTS),
        this.getItemCount(EquipmentRelatedItemType.MAPS),
        this.getEquipmentRelationship(),
      ]);

    return {
      jobs,
      issues,
      documents,
      pictures,
      competencyRequirements,
      maps,
      relationship,
    };
  }

  private parseCount(text: string): number {
    const match = text.match(/\((\d+)\)/);

    if (!match) {
      throw new Error(`Unable to parse related item count from '${text}'.`);
    }

    return Number(match[1]);
  }
}
