export const shopCategories = [
  { category: "laptops", slug: "laptops", label: "Laptops" },
] as const;

export type ShopCategoryChoice = (typeof shopCategories)[number];

export function categoryBySlug(slug: string) {
  return shopCategories.find((category) => category.slug === slug) ?? null;
}
