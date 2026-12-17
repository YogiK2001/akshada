"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/Button";
import { frames, getFrame, getSize, priceOf, rupees, shipping, sizes, type FrameId, type SizeId } from "@/content/shop";
import { addToCart } from "@/lib/cart";
import { QtyStepper } from "./QtyStepper";

const option =
  "relative flex cursor-pointer flex-col rounded-[var(--radius-btn)] border border-ink/25 bg-cream transition-colors hover:border-ink has-[:checked]:border-terracotta-deep has-[:checked]:bg-sand has-[:checked]:shadow-[inset_0_0_0_1px_var(--color-terracotta-deep)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-terracotta";

/** Frame, size, quantity, the price that follows them, and Add to cart. */
export function BuyPanel({ slug }: { slug: string }) {
  const [frame, setFrame] = useState<FrameId>("classic");
  const [size, setSize] = useState<SizeId>("6x8");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState("");

  const add = () => {
    addToCart({ slug, frame, size, qty });
    setAdded(`${qty} × ${getFrame(frame)!.name}, ${getSize(size)!.label}`);
    setQty(1);
  };

  return (
    <div>
      <p className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="font-serif text-[36px] leading-none tabular-nums" data-testid="price" aria-live="polite">
          {rupees(priceOf(frame, size) * qty)}
        </span>
        <span className="text-muted">{shipping}</span>
      </p>

      <fieldset className="mt-8">
        <legend className="mb-3 font-medium">Choose a frame</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {frames.map((f) => (
            <label key={f.id} className={`${option} px-4 py-3`}>
              <input type="radio" name="frame" value={f.id} checked={frame === f.id} onChange={() => setFrame(f.id)} className="sr-only" />
              <span className="font-medium">{f.name}</span>
              <span className="text-small text-muted">{f.detail}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="mb-3 font-medium">Choose a size</legend>
        <div className="grid grid-cols-3 gap-3">
          {sizes.map((s) => (
            <label key={s.id} className={`${option} items-center px-2 py-3 text-center`}>
              <input type="radio" name="size" value={s.id} checked={size === s.id} onChange={() => setSize(s.id)} className="sr-only" />
              <span className="whitespace-nowrap font-medium">{s.label}</span>
              <span className="text-small text-muted tabular-nums">{rupees(priceOf(frame, s.id))}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <QtyStepper qty={qty} onChange={setQty} label="Quantity" />
        <Button onClick={add} className="grow">
          Add to cart
        </Button>
      </div>

      <div role="status" className="mt-4">
        {added && (
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-[var(--radius-btn)] bg-sand px-4 py-3">
            <p className="text-[16px] leading-snug">
              <span className="font-medium">Added to your cart</span>
              <br />
              <span className="text-muted">{added}</span>
            </p>
            <ButtonLink href="/cart/" variant="secondary">
              View cart
            </ButtonLink>
          </div>
        )}
      </div>
    </div>
  );
}
