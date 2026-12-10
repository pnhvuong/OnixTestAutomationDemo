export const ALL_CONTROL_CATEGORIES_LABEL = 'All control categories';

export function isAllControlCategories(text: string): boolean {
  return text.trim() === ALL_CONTROL_CATEGORIES_LABEL;
}
