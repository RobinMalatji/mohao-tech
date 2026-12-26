"use server";

import { redirect } from "next/navigation";
import { isDatabaseConfigured, prisma } from "@/lib/db";
import { getProductById } from "@/lib/shop/catalogue";
import { quoteZar } from "@/lib/shop/quote";
import { readCart, saveCart } from "@/lib/shop/session";
import { createOzowPayment, ozowReadiness } from "@/lib/shop/ozow";
import { createYocoCheckout, yocoReadiness } from "@/lib/shop/yoco";
import { getPublicOrigin } from "@/lib/site";

function paymentNotice(code: string): never {
  redirect(`/shop/checkout/pay?notice=${code}`);
}

export async function continueToPayment() {
  const lines = await readCart();
  if (lines.length === 0) redirect("/shop/cart");
  redirect("/shop/checkout/pay");
}

export async function requestPayment() {
  if (yocoReadiness() === "ready") {
    await startYocoCheckout();
  }
  if (ozowReadiness() === "ready") {
    await startOzowCheckout();
  }
  paymentNotice("gateway-pending");
}

export async function startYocoCheckout() {
  const readiness = yocoReadiness();
  if (readiness !== "ready") paymentNotice(readiness);
  if (!isDatabaseConfigured()) paymentNotice("database");

  const lines = await readCart();
  const products = (
    await Promise.all(lines.map(async (line) => getProductById(line.id)))
  ).filter((product) => product !== null);
  const quote = quoteZar(lines, products);
  if (!quote) paymentNotice("empty");

  const order = await prisma.order.create({
    data: {
      amountCents: quote.amountCents,
      currency: "ZAR",
      provider: "yoco",
      items: {
        create: quote.items.map((item) => ({
          productId: item.productId,
          name: item.name,
          quantity: item.quantity,
          unitCents: item.unitCents,
        })),
      },
    },
  });

  const origin = getPublicOrigin();
  const checkout = await createYocoCheckout({
    amountCents: quote.amountCents,
    orderId: order.id,
    successUrl: `${origin}/shop/checkout/return?order=${order.id}&result=success`,
    cancelUrl: `${origin}/shop/checkout/return?order=${order.id}&result=cancel`,
    failureUrl: `${origin}/shop/checkout/return?order=${order.id}&result=failure`,
    lineItems: quote.items.map((item) => ({
      displayName: item.name,
      quantity: item.quantity,
      price: item.unitCents,
    })),
  });

  if (!checkout) paymentNotice("yoco-error");

  await prisma.order.update({
    where: { id: order.id },
    data: { yocoCheckoutId: checkout.id, mode: checkout.mode },
  });

  redirect(checkout.redirectUrl);
}

export async function startOzowCheckout() {
  if (ozowReadiness() !== "ready") paymentNotice("missing-ozow");
  if (!isDatabaseConfigured()) paymentNotice("database");

  const lines = await readCart();
  const products = (
    await Promise.all(lines.map(async (line) => getProductById(line.id)))
  ).filter((product) => product !== null);
  const quote = quoteZar(lines, products);
  if (!quote) paymentNotice("empty");

  const order = await prisma.order.create({
    data: {
      amountCents: quote.amountCents,
      currency: "ZAR",
      provider: "ozow",
      items: {
        create: quote.items.map((item) => ({
          productId: item.productId,
          name: item.name,
          quantity: item.quantity,
          unitCents: item.unitCents,
        })),
      },
    },
  });

  const origin = getPublicOrigin();
  const payment = await createOzowPayment({
    amountCents: quote.amountCents,
    orderId: order.id,
    successUrl: `${origin}/shop/checkout/return?order=${order.id}&result=success`,
    cancelUrl: `${origin}/shop/checkout/return?order=${order.id}&result=cancel`,
    errorUrl: `${origin}/shop/checkout/return?order=${order.id}&result=failure`,
    notifyUrl: `${origin}/api/ozow/notify`,
  });

  if (!payment) paymentNotice("ozow-error");

  await prisma.order.update({
    where: { id: order.id },
    data: { ozowRequestId: payment.id, mode: payment.mode },
  });

  redirect(payment.redirectUrl);
}

export async function clearCartAfterPayment(orderId: string) {
  if (!isDatabaseConfigured() || !orderId) return;
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    select: { status: true },
  });
  if (order?.status === "PAID") await saveCart([]);
}
