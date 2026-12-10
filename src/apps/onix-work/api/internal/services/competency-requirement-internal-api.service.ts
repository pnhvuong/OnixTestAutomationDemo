import { CreatedEquipment } from '@onix-work/models/equipment/created-equipment';
import { CompanyReference } from '@shared/models/company/company-reference';
import { CompetencyRequirementInternalApiClient } from '../clients/competency-requirement-internal-api.client';
import { CompetencyRequirementLinkConfig } from '../models/competency-requirement/competency-requirement-link.config';
import {
  CreateCompetencyRequirementInput,
  UpdateCompetencyRequirementInput,
} from '../models/competency-requirement/competency-requirement.inputs';
import { CompetencyRequirementDto } from '../models/competency-requirement/competency-requirement.responses';

export class CompetencyRequirementInternalApiService {
  constructor(private readonly client: CompetencyRequirementInternalApiClient) {}

  public async ensureCompetencyRequirementExists(
    input: CreateCompetencyRequirementInput,
  ): Promise<number> {
    const existingRequirement = await this.findCompetencyRequirementByDescription(
      input.description,
    );

    if (existingRequirement) {
      return existingRequirement.requirementId;
    }

    return await this.createCompetencyRequirement(input);
  }

  public async configureLinks(
    equipment: CreatedEquipment,
    requirementId: number,
    config: CompetencyRequirementLinkConfig,
    loggedInCompany?: CompanyReference,
  ): Promise<void> {
    if (config.shouldLinkControlCategory !== undefined) {
      await this.ensureControlCategoryLinkState(
        requirementId,
        equipment.controlCategory.id,
        config.shouldLinkControlCategory,
      );
    }

    if (config.shouldLinkProduct !== undefined) {
      const productId = equipment.product?.id;
      if (productId === undefined) {
        if (config.shouldLinkProduct) {
          throw new Error(
            `Cannot link product: equipment '${equipment.equipmentIdentifier}' has no product.`,
          );
        }
      } else {
        await this.ensureProductLinkState(requirementId, productId, config.shouldLinkProduct);
      }
    }

    if (config.shouldLinkEquipment !== undefined) {
      if (!loggedInCompany) {
        throw new Error('loggedInCompany is required when configuring direct equipment links.');
      }

      await this.ensureDirectEquipmentLinkState(
        requirementId,
        equipment,
        loggedInCompany,
        config.shouldLinkEquipment,
      );
    }
  }

  private async findCompetencyRequirementByDescription(
    description: string,
  ): Promise<CompetencyRequirementDto | undefined> {
    return this.findCompetencyRequirement((item) => item.description === description);
  }

  private async findCompetencyRequirementById(
    requirementId: number,
  ): Promise<CompetencyRequirementDto | undefined> {
    return this.findCompetencyRequirement((item) => item.requirementId === requirementId);
  }

  private async findCompetencyRequirement(
    predicate: (item: CompetencyRequirementDto) => boolean,
  ): Promise<CompetencyRequirementDto | undefined> {
    const pageSize = 100;
    let pageNumber = 0;

    while (true) {
      const response = await this.client.searchCompetencyRequirements(pageNumber, pageSize);

      const matchingRequirement = response.items.find(predicate);

      if (matchingRequirement) {
        return matchingRequirement;
      }

      if (response.items.length < pageSize) {
        return undefined;
      }

      pageNumber++;
    }
  }

  private async createCompetencyRequirement(
    input: CreateCompetencyRequirementInput,
  ): Promise<number> {
    const saveResponse = await this.client.createOrUpdateCompetencyRequirement({
      requirementId: 0,
      description: input.description,
      activeStatus: input.activeStatus ?? 1,
      requirementClassId: 1,
      comment: input.comment ?? null,
    });

    return saveResponse.requirementId;
  }

  public async ensureControlCategoryLinkState(
    requirementId: number,
    controlCategoryId: number,
    shouldBeLinked: boolean,
  ): Promise<void> {
    const linkedControlCategories = await this.client.getLinkedControlCategories(requirementId);

    const isLinked = linkedControlCategories.some(
      (category) => category.controlCategoryId === controlCategoryId,
    );

    if (isLinked === shouldBeLinked) {
      return;
    }

    const data = {
      requirementId,
      controlCategoryIds: [controlCategoryId],
    };

    if (shouldBeLinked) {
      await this.client.linkControlCategories(data);
    } else {
      await this.client.unlinkControlCategories(data);
    }
  }

  public async ensureProductLinkState(
    requirementId: number,
    articleId: number,
    shouldBeLinked: boolean,
  ): Promise<void> {
    const linkedArticles = await this.client.getLinkedArticles(requirementId);

    const isLinked = linkedArticles.some((article) => article.articleId === articleId);

    if (isLinked === shouldBeLinked) {
      return;
    }

    const data = {
      requirementId,
      articleIds: [articleId],
    };

    if (shouldBeLinked) {
      await this.client.linkArticles(data);
    } else {
      await this.client.unlinkArticles(data);
    }
  }

  public async ensureDirectEquipmentLinkState(
    requirementId: number,
    equipment: CreatedEquipment,
    loggedInCompany: CompanyReference,
    shouldBeLinked: boolean,
  ): Promise<void> {
    const isOwnerCompany = equipment.owner.id === loggedInCompany.id;

    if (!isOwnerCompany) {
      if (shouldBeLinked) {
        throw new Error(
          `Cannot directly link equipment ${equipment.equipmentIdentifier}: ` +
            'equipment owner differs from the logged-in company.',
        );
      }

      return;
    }

    const isLinked = await this.hasDirectEquipmentLink(requirementId, equipment.apiId);

    if (isLinked === shouldBeLinked) {
      return;
    }

    const data = {
      requirementId,
      equipmentIds: [equipment.apiId],
    };

    if (shouldBeLinked) {
      await this.client.linkEquipment(data);
    } else {
      await this.client.unlinkEquipment(data);
    }
  }

  public async hasDirectEquipmentLink(
    requirementId: number,
    equipmentId: number,
  ): Promise<boolean> {
    const linkedEquipment = await this.client.getLinkedEquipment(requirementId);

    return linkedEquipment.some((equipment) => equipment.equipmentId === equipmentId);
  }

  public async updateCompetencyRequirement(
    input: UpdateCompetencyRequirementInput,
  ): Promise<number> {
    const existingRequirement = await this.findCompetencyRequirementById(input.requirementId);

    if (!existingRequirement) {
      throw new Error(`Competency requirement ${input.requirementId} not found.`);
    }

    const saveResponse = await this.client.createOrUpdateCompetencyRequirement({
      requirementId: input.requirementId,
      description: input.description,
      activeStatus: input.activeStatus,
      requirementClassId: 1,
      comment: input.comment,
    });

    return saveResponse.requirementId;
  }
}
