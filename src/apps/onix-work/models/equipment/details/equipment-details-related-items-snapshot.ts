import { EquipmentRelationship } from './equipment-relationship';

export type EquipmentRelatedItemsSnapshot = {
  jobs: number;
  issues: number;
  documents: number;
  pictures: number;
  competencyRequirements: number;
  maps: number;
  relationship: EquipmentRelationship;
};
