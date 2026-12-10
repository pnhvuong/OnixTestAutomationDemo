export interface CreateCompetencyRequirementInput {
  description: string;
  activeStatus?: number;
  comment?: string | null;
}

export interface UpdateCompetencyRequirementInput {
  requirementId: number;
  description: string;
  activeStatus: number;
  comment: string | null;
}
