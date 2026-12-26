import { cache } from "react";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { isDatabaseConfigured, prisma } from "@/lib/db";
import {
  mergeCatalogue,
  type CatalogueRecord,
} from "@/lib/shop/catalogue-edit";
import { laptopProductIds, laptopProducts } from "@/lib/shop/laptops";
import { currencies, type Currency } from "@/lib/shop/money";

export type ShopProduct = {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  categoryLabel: string;
  productType: string;
  audience: string;
  version: string;
  licence: string;
  summary: string;
  description: string;
  benefits: string[];
  compatibility: string[];
  tags: string[];
  prices: Record<Currency, number>;
  disclaimer?: string;
};

export type ShopCategory = {
  slug: string;
  label: string;
  count: number;
};

export type IncludedFile = {
  path: string;
  bytes: number;
};

const libraryRoot = path.join(process.cwd(), "products", "library");
const idPattern = /^[A-Z]{2,4}-\d{3}$/;

export async function readFileProducts(): Promise<ShopProduct[]> {
  return laptopProducts.map((product) => ({ ...product }));
}

async function readCatalogueRows(): Promise<CatalogueRecord[]> {
  if (!isDatabaseConfigured()) return [];

  try {
    return await prisma.catalogueProduct.findMany();
  } catch (error) {
    console.error("Catalogue overrides could not be loaded", error);
    return [];
  }
}

export const getProducts = cache(async (): Promise<ShopProduct[]> => {
  const [files, rows] = await Promise.all([readFileProducts(), readCatalogueRows()]);
  const allowed = new Set<string>(laptopProductIds);
  return mergeCatalogue(
    files,
    rows.filter((row) => allowed.has(row.id)),
  ).filter((product) => allowed.has(product.id));
});

export async function getProductBySlug(slug: string) {
  const products = await getProducts();
  return products.find((product) => product.slug === slug) ?? null;
}

export async function getProductById(id: string) {
  const products = await getProducts();
  return products.find((product) => product.id === id) ?? null;
}

export async function getCategories(): Promise<ShopCategory[]> {
  const products = await getProducts();
  const categories = new Map<string, ShopCategory>();

  for (const product of products) {
    const current = categories.get(product.categorySlug);
    if (current) {
      current.count += 1;
    } else {
      categories.set(product.categorySlug, {
        slug: product.categorySlug,
        label: product.categoryLabel,
        count: 1,
      });
    }
  }

  const order = ["laptops"];

  return [...categories.values()].sort(
    (a, b) => order.indexOf(a.slug) - order.indexOf(b.slug),
  );
}

export async function getProductsInCategory(slug: string) {
  const products = await getProducts();
  return products.filter((product) => product.categorySlug === slug);
}

export async function searchProducts(query: string) {
  const needle = query.trim().toLowerCase();
  const products = await getProducts();
  if (!needle) return products;

  return products.filter((product) => {
    const haystack = [
      product.id,
      product.name,
      product.summary,
      product.categoryLabel,
      product.productType,
      ...product.tags,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}

export async function getIncludedFiles(id: string): Promise<IncludedFile[]> {
  if (!idPattern.test(id)) return [];

  try {
    const raw = await readFile(
      path.join(libraryRoot, id, "customer", "manifest.json"),
      "utf8",
    );
    const manifest = JSON.parse(raw) as { files?: IncludedFile[] };
    return (manifest.files ?? []).filter(
      (file) => !file.path.startsWith("preview/"),
    );
  } catch {
    return [];
  }
}

export function coverPath(id: string) {
  return `/shop/covers/${id}`;
}

export function priceFor(product: ShopProduct, currency: Currency) {
  const cents = product.prices[currency];
  if (!Number.isInteger(cents) || cents <= 0) {
    throw new Error(`Missing ${currency} price for ${product.id}`);
  }
  return cents;
}

export const shopCurrencies = currencies;
