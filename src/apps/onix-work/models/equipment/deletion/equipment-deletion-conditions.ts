import { CreatedEquipment } from '../created-equipment';
import { EquipmentDeletionDetailsSnapshot } from './equipment-deletion-details-snapshot';

export type EquipmentDeletionConditions = {
  equipment: CreatedEquipment;
  details: EquipmentDeletionDetailsSnapshot;
  canManage: boolean;
  hasDirectEquipmentLink: boolean;
};
