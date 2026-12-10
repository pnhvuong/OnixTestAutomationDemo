import { EquipmentActiveStatus } from '@onix-work/models/equipment/equipment-active-status';

export const EQUIPMENT_ACTIVE_STATUS_IDS: Record<EquipmentActiveStatus, number> = {
  [EquipmentActiveStatus.ACTIVE]: 1,
  [EquipmentActiveStatus.INACTIVE]: 2,
  [EquipmentActiveStatus.SCRAPPED]: 3,
  [EquipmentActiveStatus.MISSING]: 4,
};
