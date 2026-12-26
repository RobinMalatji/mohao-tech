import { describe, expect, it } from "vitest";
import { getCategories, getProductBySlug, getProducts } from "@/lib/shop/catalogue";
import { currencies, formatPrice } from "@/lib/shop/money";

describe("shop catalogue", () => {
  it("loads exactly two laptop products with explicit prices", async () => {
    const products = await getProducts();
    const slugs = new Set(products.map((product) => product.slug));

    expect(products).toHaveLength(2);
    expect(slugs.size).toBe(2);
    expect(products.every((product) => product.categorySlug === "laptops")).toBe(true);
    expect(products.map((product) => product.id).sort()).toEqual(["LAP-001", "LAP-002"]);
    expect(formatPrice(849900, "ZAR")).toContain("8");
    expect(await getProductBySlug("household-monthly-budget")).toBeNull();

    for (const product of products) {
      for (const currency of currencies) {
        expect(Number.isInteger(product.prices[currency])).toBe(true);
        expect(product.prices[currency]).toBeGreaterThan(0);
      }
    }
  }, 20000);

  it("groups both laptops into one category", async () => {
    const [products, categories] = await Promise.all([
      getProducts(),
      getCategories(),
    ]);
    const counted = categories.reduce((total, category) => total + category.count, 0);

    expect(categories).toHaveLength(1);
    expect(categories[0]?.slug).toBe("laptops");
    expect(categories[0]?.count).toBe(2);
    expect(counted).toBe(products.length);
  }, 20000);
});
