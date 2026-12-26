import type { Metadata } from "next";
import Link from "next/link";
import { continueToPayment } from "@/actions/checkout";
import { loadCartView } from "@/lib/shop/cart-view";
import { formatPrice } from "@/lib/shop/money";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default async function CheckoutPage() {
  const { items, quote } = await loadCartView();

  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
      <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ember">Checkout</p>
      <h1 className="mt-3 text-5xl font-semibold tracking-[-0.06em]">Review your order</h1>
      {items.length === 0 || !quote ? (
        <p className="mt-8 text-muted">
          Your cart is empty.{" "}
          <Link href="/shop" className="text-ink underline underline-offset-4">
            Browse the shop
          </Link>
          .
        </p>
      ) : (
        <>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {items.map((item) => (
              <li key={item.product.id} className="flex items-center justify-between py-4 text-sm">
                <span>
                  {item.product.name} × {item.qty}
                </span>
                <span>{formatPrice(item.product.prices.ZAR * item.qty, "ZAR")}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-right text-lg tracking-[-0.03em]">
            {formatPrice(quote.amountCents, "ZAR")}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
            Checkout charges the listed rand total. The next step is payment. This site does
            not collect or store card numbers.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <form action={continueToPayment}>
              <button
                type="submit"
                className="btn btn-primary min-h-12 rounded-full px-6 text-sm font-medium"
              >
                Continue to payment
              </button>
            </form>
            <Link
              href="/shop/cart"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-line px-6 text-sm"
            >
              Back to cart
            </Link>
          </div>
        </>
      )}
    </main>
  );
}
