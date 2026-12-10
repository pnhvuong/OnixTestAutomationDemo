export enum EquipmentRelationshipType {
  NONE = 'NONE',
  MAIN = 'MAIN',
  SUB = 'SUB',
}

export type EquipmentRelationship = {
  type: EquipmentRelationshipType;
  count: number;
};
