import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Mohao Tech shop for laptops. Sample catalogue listings with cart, checkout and payment.",
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
