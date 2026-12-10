export type FilterInteractionType = 'text' | 'dropdown' | 'lookup';

export type FilterCriterion<T extends string = FilterInteractionType> = {
  label: string;
  key?: string;
  interactionType: T;
};
