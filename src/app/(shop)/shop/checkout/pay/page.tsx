import type { Metadata } from "next";
import Link from "next/link";
import { requestPayment, startOzowCheckout, startYocoCheckout } from "@/actions/checkout";
import { loadCartView } from "@/lib/shop/cart-view";
import { formatPrice } from "@/lib/shop/money";
import { ozowReadiness } from "@/lib/shop/ozow";
import { yocoReadiness } from "@/lib/shop/yoco";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Payment",
  robots: { index: false, follow: false },
};

const notices: Record<string, string> = {
  "missing-key": "Yoco is not configured on this server, so nothing was charged.",
  "missing-webhook":
    "The Yoco webhook secret is not set, so checkout stayed closed. Nothing was charged.",
  database: "The order could not be saved, so checkout did not start.",
  "yoco-error": "Yoco did not open a checkout. Nothing was charged.",
  "missing-ozow": "Ozow is not configured on this server, so nothing was charged.",
  "ozow-error": "Ozow did not open a payment page. Nothing was charged.",
  empty: "The cart has no chargeable products.",
  "gateway-pending":
    "Payment cannot complete until a payment gateway is connected. Nothing was charged.",
};

export default async function PaymentPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  const [{ notice }, { items, quote }] = await Promise.all([searchParams, loadCartView()]);
  const yoco = yocoReadiness();
  const ozow = ozowReadiness();
  const gatewayReady = yoco === "ready" || ozow === "ready";
  const noticeText = notice ? notices[notice] : undefined;

  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
      <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ember">Payment</p>
      <h1 className="mt-3 text-5xl font-semibold tracking-[-0.06em]">Pay for this order</h1>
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
          <p className="mt-6 text-lg tracking-[-0.03em]">{formatPrice(quote.amountCents, "ZAR")}</p>
          {noticeText ? <p className="mt-6 text-sm text-ink">{noticeText}</p> : null}

          {gatewayReady ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="border border-line bg-surface p-6">
                <h2 className="text-lg font-semibold tracking-[-0.03em]">Pay with Yoco</h2>
                {yoco === "ready" ? (
                  <>
                    <p className="mt-3 text-sm leading-7 text-muted">
                      Card payment on Yoco for {formatPrice(quote.amountCents, "ZAR")}. The
                      order is paid only after Yoco confirms it. Card numbers are entered on
                      Yoco, not on this site.
                    </p>
                    <form action={startYocoCheckout} className="mt-6">
                      <button
                        type="submit"
                        className="btn btn-primary min-h-12 rounded-full px-6 text-sm font-medium"
                      >
                        Pay {formatPrice(quote.amountCents, "ZAR")} with Yoco
                      </button>
                    </form>
                  </>
                ) : (
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {yoco === "missing-webhook"
                      ? "The Yoco webhook secret is not set, so card checkout stays closed."
                      : "The Yoco secret key is not set, so this order cannot charge a card."}
                  </p>
                )}
              </div>
              <div className="border border-line bg-surface p-6">
                <h2 className="text-lg font-semibold tracking-[-0.03em]">Pay with Ozow</h2>
                {ozow === "ready" ? (
                  <>
                    <p className="mt-3 text-sm leading-7 text-muted">
                      Instant EFT on Ozow for {formatPrice(quote.amountCents, "ZAR")}. Coming
                      back from Ozow does not mark the order paid. Ozow must confirm the amount.
                    </p>
                    <form action={startOzowCheckout} className="mt-6">
                      <button
                        type="submit"
                        className="btn btn-primary min-h-12 rounded-full px-6 text-sm font-medium"
                      >
                        Pay {formatPrice(quote.amountCents, "ZAR")} with Ozow
                      </button>
                    </form>
                  </>
                ) : (
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Ozow needs a site code, API key, and private key on this server before
                    this order can open a bank payment. Nothing is charged until then.
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-8 border border-line bg-surface p-6">
              <h2 className="text-lg font-semibold tracking-[-0.03em]">
                Payment gateway not connected
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                Payment cannot complete until a gateway is connected. This page does not
                collect card numbers, and nothing is charged from this screen.
              </p>
              <form action={requestPayment} className="mt-6">
                <button
                  type="submit"
                  className="btn btn-primary min-h-12 rounded-full px-6 text-sm font-medium"
                >
                  Try payment
                </button>
              </form>
            </div>
          )}

          <Link href="/shop/checkout" className="mt-8 inline-block text-sm underline underline-offset-4">
            Back to checkout
          </Link>
        </>
      )}
    </main>
  );
}
