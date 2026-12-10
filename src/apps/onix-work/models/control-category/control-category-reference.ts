export type ControlCategoryReference = {
  id: number;
  code: string;
  name: string;
};

export function getControlCategoryDisplayName(category: ControlCategoryReference): string {
  return `${category.code} - ${category.name}`;
}
