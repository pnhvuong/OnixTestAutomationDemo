import { RequestHandler } from '@framework/api/request-handler';
import {
  ArticleLinkRequest,
  ControlCategoryLinkRequest,
  EquipmentLinkRequest,
  SaveCompetencyRequirementRequest,
} from '../models/competency-requirement/competency-requirement.requests';
import {
  SearchCompetencyRequirementsResponse,
  LinkedArticleDto,
  LinkedControlCategoryDto,
  LinkedEquipmentDto,
  SaveCompetencyRequirementResponse,
} from '../models/competency-requirement/competency-requirement.responses';

export class CompetencyRequirementInternalApiClient {
  constructor(private readonly createRequestHandler: () => RequestHandler) {}

  public async searchCompetencyRequirements(
    pageNumber = 0,
    pageSize = 100,
  ): Promise<SearchCompetencyRequirementsResponse> {
    return this.createRequestHandler()
      .path('/Setting/SearchRequirement')
      .body({ pageNumber, pageSize })
      .post<SearchCompetencyRequirementsResponse>(200);
  }

  public async createOrUpdateCompetencyRequirement(
    requestBody: SaveCompetencyRequirementRequest,
  ): Promise<SaveCompetencyRequirementResponse> {
    return this.createRequestHandler()
      .path('/Setting/CreateOrUpdateRequirement')
      .body(requestBody)
      .post<SaveCompetencyRequirementResponse>(200);
  }

  public async getLinkedControlCategories(
    requirementId: number,
  ): Promise<LinkedControlCategoryDto[]> {
    return this.createRequestHandler()
      .path('/Setting/SearchRequirementControlCategories')
      .params({ requirementId })
      .get<LinkedControlCategoryDto[]>(200);
  }

  public async linkControlCategories(requestBody: ControlCategoryLinkRequest): Promise<void> {
    const success = await this.createRequestHandler()
      .path('/Setting/LinkControlCategoriesForRequirement')
      .body(requestBody)
      .post<boolean>(200);

    if (success !== true) {
      throw new Error(
        `API failed to link control categories for competency requirement ${requestBody.requirementId}.`,
      );
    }
  }

  public async unlinkControlCategories(requestBody: ControlCategoryLinkRequest): Promise<void> {
    const success = await this.createRequestHandler()
      .path('/Setting/UnlinkControlCategoriesForRequirement')
      .body(requestBody)
      .post<boolean>(200);

    if (success !== true) {
      throw new Error(
        `API failed to unlink control categories for competency requirement ${requestBody.requirementId}.`,
      );
    }
  }

  public async getLinkedArticles(requirementId: number): Promise<LinkedArticleDto[]> {
    return this.createRequestHandler()
      .path('/Setting/SearchRequirementArticles')
      .params({ requirementId })
      .get<LinkedArticleDto[]>(200);
  }

  public async linkArticles(requestBody: ArticleLinkRequest): Promise<void> {
    const success = await this.createRequestHandler()
      .path('/Setting/LinkArticlesForRequirement')
      .body(requestBody)
      .post<boolean>(200);

    if (success !== true) {
      throw new Error(
        `API failed to link articles for competency requirement ${requestBody.requirementId}.`,
      );
    }
  }

  public async unlinkArticles(requestBody: ArticleLinkRequest): Promise<void> {
    const success = await this.createRequestHandler()
      .path('/Setting/UnlinkArticlesForRequirement')
      .body(requestBody)
      .post<boolean>(200);

    if (success !== true) {
      throw new Error(
        `API failed to unlink articles for competency requirement ${requestBody.requirementId}.`,
      );
    }
  }

  public async getLinkedEquipment(requirementId: number): Promise<LinkedEquipmentDto[]> {
    return this.createRequestHandler()
      .path('/Setting/SearchRequirementEquipment')
      .params({ requirementId })
      .get<LinkedEquipmentDto[]>(200);
  }

  public async linkEquipment(requestBody: EquipmentLinkRequest): Promise<void> {
    const success = await this.createRequestHandler()
      .path('/Setting/LinkEquipmentForRequirement')
      .body(requestBody)
      .post<boolean>(200);

    if (success !== true) {
      throw new Error(
        `API failed to link equipment for competency requirement ${requestBody.requirementId}.`,
      );
    }
  }

  public async unlinkEquipment(requestBody: EquipmentLinkRequest): Promise<void> {
    const success = await this.createRequestHandler()
      .path('/Setting/UnlinkEquipmentForRequirement')
      .body(requestBody)
      .post<boolean>(200);

    if (success !== true) {
      throw new Error(
        `API failed to unlink equipment for competency requirement ${requestBody.requirementId}.`,
      );
    }
  }
}
