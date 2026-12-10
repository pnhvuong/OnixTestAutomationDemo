import { FilterCriterion, FilterInteractionType } from '@shared/types/filter-criterion';

type EquipmentInteractionType = FilterInteractionType | 'ownership';

export type EquipmentFilterDefinition = FilterCriterion<EquipmentInteractionType> & {
  key: string;
};

export const EQUIPMENT_FILTER_CRITERIA = {
  GLOBAL_ID: {
    label: 'Global ID',
    key: 'globalId',
    interactionType: 'text',
  },

  SERIAL_NUMBER: {
    label: 'Serial no.',
    key: 'serialNumber',
    interactionType: 'text',
  },

  EQUIPMENT_CLASS: {
    label: 'Equipment class',
    key: 'equipmentTypes',
    interactionType: 'dropdown',
  },

  CREATED_DATE: {
    label: 'Created date',
    key: 'createdDate',
    interactionType: 'dropdown',
  },

  EQUIPMENT_OWNERSHIP: {
    label: 'Equipment ownership',
    key: 'ownerShip',
    interactionType: 'ownership',
  },
} as const satisfies Record<string, EquipmentFilterDefinition>;

export type EquipmentFilterCriterion =
  (typeof EQUIPMENT_FILTER_CRITERIA)[keyof typeof EQUIPMENT_FILTER_CRITERIA];

export type EquipmentTextFilterCriterion = Extract<
  EquipmentFilterCriterion,
  { interactionType: 'text' }
>;

export type EquipmentDropdownFilterCriterion = Extract<
  EquipmentFilterCriterion,
  { interactionType: 'dropdown' }
>;

export type EquipmentOwnershipFilterCriterion = Extract<
  EquipmentFilterCriterion,
  { interactionType: 'ownership' }
>;
