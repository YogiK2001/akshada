"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/Button";
import { getFrame, getProduct, getSize, priceOf, rupees } from "@/content/shop";
import { clearCart, lineId, removeLine, setQty, useCart } from "@/lib/cart";
import { cartTotal, linePrice, orderMessage } from "@/lib/order";
import { whatsappUrl } from "@/lib/site";
import { Framed } from "./Framed";
import { QtyStepper } from "./QtyStepper";

export function CartView() {
  const { lines, ready } = useCart();
  const [opened, setOpened] = useState(false);

  if (!ready) return <p className="min-h-72">Loading your cart.</p>;

  if (!lines.length)
    return (
      <div className="min-h-72">
        <p className="text-lead">Your cart is empty.</p>
        <ButtonLink href="/" className="mt-6">
          See the art
        </ButtonLink>
      </div>
    );

  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start">
      <ul className="border-t border-brass">
        {lines.map((l) => {
          const p = getProduct(l.slug)!;
          const id = lineId(l);
          return (
            <li key={id} className="grid grid-cols-[96px_1fr] gap-x-5 border-b border-brass/60 py-7 sm:grid-cols-[132px_1fr] sm:gap-x-8">
              <Link href={`/product/${l.slug}/`} className="hang block self-start" tabIndex={-1} aria-hidden="true">
                <Framed slug={l.slug} sizes="132px" decorative className="frame-small" />
              </Link>
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-[26px] leading-tight">
                    <Link href={`/product/${l.slug}/`} className="decoration-2 underline-offset-[6px] hover:underline">
                      {p.name}
                    </Link>
                  </h2>
                  <p className="text-[21px] font-semibold tabular-nums">{rupees(linePrice(l))}</p>
                </div>
                <p className="mt-1 leading-snug text-bark">
                  {getFrame(l.frame)!.name}, {getSize(l.size)!.label}
                  <br />
                  {rupees(priceOf(l.frame, l.size))} each
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <QtyStepper qty={l.qty} onChange={(n) => setQty(id, n)} label={`Quantity of ${p.name}`} />
                  <button
                    type="button"
                    onClick={() => removeLine(id)}
                    aria-label={`Remove ${p.name}, ${getFrame(l.frame)!.name}, ${getSize(l.size)!.label}`}
                    className="text-link font-medium"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="rounded-[4px] bg-paper p-6 shadow-[0_1px_2px_rgb(60_30_8/0.2),0_14px_34px_-16px_rgb(60_30_8/0.4)] sm:p-8 lg:sticky lg:top-[104px]">
        <dl>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-[21px] font-semibold">Total</dt>
            <dd className="font-display text-[48px] leading-none" data-testid="total">
              {rupees(cartTotal(lines))}
            </dd>
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-4">
            <dt>Shipping all over India</dt>
            <dd className="font-semibold">Free</dd>
          </div>
        </dl>
        <ButtonLink href={whatsappUrl(orderMessage(lines))} className="mt-7 w-full" onClick={() => setOpened(true)}>
          Order on WhatsApp
        </ButtonLink>
        <p className="mt-4 text-small">WhatsApp opens with your order written out. Add your name and address, then press send.</p>
        <div role="status">
          {opened && (
            <div className="mt-5 border-t border-brass pt-4">
              <p>Sent the message? You can empty the cart now.</p>
              <Button variant="quiet" onClick={clearCart}>
                Empty the cart
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
