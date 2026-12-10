export interface CompetencyRequirementDto {
  requirementId: number;
  description: string;
  activeStatus: number;
  comment: string | null;
  requirementClassId: number;
}

export interface SaveCompetencyRequirementResponse {
  requirementId: number;
}

export interface SearchCompetencyRequirementsResponse {
  items: CompetencyRequirementDto[];
  totalItems: number;
  pageSize: number;
  pageNumber: number;
  isLastPage: boolean;
}

export interface LinkedControlCategoryDto {
  controlCategoryId: number;
  controlCategoryName: string;
}

export interface LinkedArticleDto {
  articleId: number;
  articleNo: string;
}

export interface LinkedEquipmentDto {
  equipmentId: number;
  equipmentIdentifier: string;
}
