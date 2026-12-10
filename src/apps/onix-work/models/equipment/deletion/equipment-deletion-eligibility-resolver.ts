import { EquipmentDeletionConditions } from './equipment-deletion-conditions';

export type EquipmentDeletionEligibility = {
  canDelete: boolean;
  blockingReasons: string[];
};

export class EquipmentDeletionEligibilityResolver {
  private constructor() {}

  public static resolve(conditions: EquipmentDeletionConditions): EquipmentDeletionEligibility {
    const {
      details,
      canManage,
      hasDirectEquipmentLink: hasDirectCompetencyRequirement,
    } = conditions;

    const blockingReasons: string[] = [];

    if (!canManage) {
      blockingReasons.push('The User does not have permission to manage the equipment');
    }

    if (hasDirectCompetencyRequirement) {
      blockingReasons.push('Equipment has a directly linked competency requirement');
    }

    if (details.hasJob) {
      blockingReasons.push('Equipment has a linked job');
    }

    if (details.hasIssue) {
      blockingReasons.push('Equipment has a linked issue');
    }

    if (details.hasDocument) {
      blockingReasons.push('Equipment has a linked document');
    }

    if (details.hasPicture) {
      blockingReasons.push('Equipment has a linked picture');
    }

    if (details.isMainEquipment) {
      blockingReasons.push('Equipment is main equipment in a main/sub equipment relationship');
    }

    if (details.hasMap) {
      blockingReasons.push('Equipment has a linked map');
    }

    if (details.hasProject) {
      blockingReasons.push('Equipment has a linked project');
    }

    return {
      canDelete: blockingReasons.length === 0,
      blockingReasons,
    };
  }
}
