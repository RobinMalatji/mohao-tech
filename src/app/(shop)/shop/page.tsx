import type { Metadata } from "next";
import Link from "next/link";
import { ProductGrid } from "@/components/shop/product-card";
import { getProducts } from "@/lib/shop/catalogue";
import { getCurrency } from "@/lib/shop/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse laptops in the Mohao Tech shop. Sample catalogue listings with rand prices, cart and checkout.",
  alternates: { canonical: "/shop" },
};

export default async function GalleryPage() {
  const [products, currency] = await Promise.all([getProducts(), getCurrency()]);

  return (
    <main className="px-5 py-8 sm:px-8">
      <h1 className="text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Laptops</h1>
      <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
        {products.length} sample laptop listings. Open a product to add it to the cart or buy
        through checkout. For a PC build, laptop repair, screen replacement or upgrade, see{" "}
        <Link
          href="/services/it-support"
          className="text-ink underline decoration-signal/70 underline-offset-4 hover:decoration-signal"
        >
          IT Support
        </Link>
        .
      </p>
      <form action="/shop/search" className="mt-6">
        <label className="sr-only" htmlFor="gallery-search">
          Search products
        </label>
        <input
          id="gallery-search"
          name="q"
          placeholder="Search laptops"
          className="h-12 w-full rounded-xl border border-line bg-white px-4 text-sm outline-none placeholder:text-muted"
        />
      </form>
      <div className="mt-12">
        <ProductGrid products={products} currency={currency} />
      </div>
    </main>
  );
}
