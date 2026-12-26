import { getProductById, type ShopProduct } from "@/lib/shop/catalogue";
import { quoteZar } from "@/lib/shop/quote";
import { getCurrency, readCart } from "@/lib/shop/session";
import type { Currency } from "@/lib/shop/money";

export type CartItem = {
  product: ShopProduct;
  qty: number;
};

export async function loadCartView(): Promise<{
  items: CartItem[];
  currency: Currency;
  total: number;
  quote: ReturnType<typeof quoteZar>;
}> {
  const [lines, currency] = await Promise.all([readCart(), getCurrency()]);
  const items = (
    await Promise.all(
      lines.map(async (line) => {
        const product = await getProductById(line.id);
        return product ? { product, qty: line.qty } : null;
      }),
    )
  ).filter((item) => item !== null);
  const total = items.reduce(
    (sum, item) => sum + item.product.prices[currency] * item.qty,
    0,
  );
  const quote = quoteZar(
    items.map((item) => ({ id: item.product.id, qty: item.qty })),
    items.map((item) => item.product),
  );

  return { items, currency, total, quote };
}
