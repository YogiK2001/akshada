"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/Button";
import { getFrame, getProduct, getSize, priceOf, rupees } from "@/content/shop";
import { cartTotal, clearCart, lineId, linePrice, orderMessage, removeLine, setQty, useCart } from "@/lib/cart";
import { whatsappUrl } from "@/lib/site";
import { ProductPicture } from "./ProductPicture";
import { QtyStepper } from "./QtyStepper";

export function CartView() {
  const { lines, ready } = useCart();
  const [opened, setOpened] = useState(false);

  if (!ready) return <p className="min-h-60 text-muted">Loading your cart.</p>;

  if (!lines.length)
    return (
      <div className="min-h-60">
        <p className="text-lead text-muted">Your cart is empty.</p>
        <ButtonLink href="/" className="mt-6">
          See the art
        </ButtonLink>
      </div>
    );

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
      <ul className="border-t border-line lg:col-span-7">
        {lines.map((l) => {
          const p = getProduct(l.slug)!;
          const id = lineId(l);
          return (
            <li key={id} className="grid grid-cols-[88px_1fr] gap-x-4 border-b border-line py-6 sm:grid-cols-[112px_1fr] sm:gap-x-6">
              <Link href={`/product/${l.slug}/`} className="block aspect-[6/7] self-start overflow-hidden rounded-[var(--radius-mat)] bg-[#191412]" tabIndex={-1} aria-hidden="true">
                <ProductPicture slug={l.slug} view="framed" sizes="112px" decorative className="h-full w-full object-cover" />
              </Link>
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-[20px] leading-snug">
                    <Link href={`/product/${l.slug}/`} className="hover:text-terracotta-deep">
                      {p.name}
                    </Link>
                  </h2>
                  <p className="font-medium tabular-nums">{rupees(linePrice(l))}</p>
                </div>
                <p className="mt-1 text-[16px] leading-snug text-muted">
                  {getFrame(l.frame)!.name}, {getSize(l.size)!.label}
                  <br />
                  {rupees(priceOf(l.frame, l.size))} each
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <QtyStepper qty={l.qty} onChange={(n) => setQty(id, n)} label={`Quantity of ${p.name}`} />
                  <button
                    type="button"
                    onClick={() => removeLine(id)}
                    aria-label={`Remove ${p.name}, ${getFrame(l.frame)!.name}, ${getSize(l.size)!.label}`}
                    className="link-quiet text-[16px] text-muted hover:text-terracotta-deep"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="lg:col-span-4 lg:col-start-9">
        <div className="rounded-[var(--radius-mat)] bg-sand p-6 lg:sticky lg:top-24">
          <dl className="grid grid-cols-[1fr_auto]">
            <dt className="pb-4 text-muted">Shipping all over India</dt>
            <dd className="pb-4 text-right font-medium">Free</dd>
            <dt className="border-t border-line pt-4 font-medium">Total</dt>
            <dd className="border-t border-line pt-4 text-right font-serif text-[28px] leading-none tabular-nums" data-testid="total">
              {rupees(cartTotal(lines))}
            </dd>
          </dl>
          <ButtonLink href={whatsappUrl(orderMessage(lines))} className="mt-6 w-full" onClick={() => setOpened(true)}>
            Order on WhatsApp
          </ButtonLink>
          <p className="mt-4 text-small text-muted">WhatsApp opens with your order written out. Add your name and address, then press send.</p>
          <div role="status">
            {opened && (
              <div className="mt-4 border-t border-line pt-4">
                <p className="text-[16px]">Sent the message? You can empty the cart now.</p>
                <Button variant="quiet" onClick={clearCart}>
                  Empty the cart
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
