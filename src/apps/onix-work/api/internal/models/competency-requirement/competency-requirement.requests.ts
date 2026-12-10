export interface SaveCompetencyRequirementRequest {
  requirementId: number;
  description: string;
  activeStatus: number;
  requirementClassId: number;
  comment: string | null;
}

export interface ControlCategoryLinkRequest {
  requirementId: number;
  controlCategoryIds: number[];
}

export interface ArticleLinkRequest {
  requirementId: number;
  articleIds: number[];
}

export interface EquipmentLinkRequest {
  requirementId: number;
  equipmentIds: number[];
}
