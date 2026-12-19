"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/Button";
import { frames, getFrame, getSize, pictureOf, priceOf, rupees, shipping, sizes, type SizeId } from "@/content/shop";
import { addToCart } from "@/lib/cart";
import { Framed } from "./Framed";
import { useFrameChoice } from "./ProductStage";
import { QtyStepper } from "./QtyStepper";

const option =
  "group/opt relative cursor-pointer rounded-[4px] border border-brass/60 transition-colors has-[:checked]:border-kumkum has-[:checked]:bg-plaster has-[:checked]:shadow-[inset_0_0_0_1px_var(--color-kumkum)] has-[:not(:checked)]:hover:border-bark has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-ink";

/** The radio mark beside a choice. */
const Mark = () => (
  <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full border-[1.5px] border-bark group-has-[:checked]/opt:border-kumkum">
    <span className="size-2.5 scale-0 rounded-full bg-kumkum transition-transform duration-200 group-has-[:checked]/opt:scale-100" />
  </span>
);

/** Frame, size, quantity, the price that follows them, and Add to cart. */
export function BuyPanel({ slug }: { slug: string }) {
  const { frame, setFrame } = useFrameChoice();
  const [size, setSize] = useState<SizeId>("6x8");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState("");
  const { width, height } = pictureOf(slug, "plain");
  const ratio = width / height;

  const add = () => {
    addToCart({ slug, frame, size, qty });
    setAdded(`${qty} × ${getFrame(frame)!.name}, ${getSize(size)!.label}`);
    setQty(1);
  };

  return (
    <div>
      <p className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="font-display text-[44px] leading-none" data-testid="price" aria-live="polite">
          {rupees(priceOf(frame, size) * qty)}
        </span>
        <span className="font-medium">{shipping}</span>
      </p>

      <fieldset className="mt-6">
        <legend className="mb-2 text-[20px] font-semibold">Frame</legend>
        <div className="grid gap-2.5">
          {frames.map((f) => (
            <label key={f.id} className={`${option} flex items-center gap-4 px-4 py-3`}>
              <input type="radio" name="frame" value={f.id} checked={frame === f.id} onChange={() => setFrame(f.id)} className="sr-only" />
              <Mark />
              <span className="grow">
                <span className="block leading-tight font-semibold">{f.name}</span>
                <span className="mt-0.5 block text-small text-bark">{f.detail}</span>
              </span>
              <span className="text-[20px] font-semibold tabular-nums">{rupees(priceOf(f.id, size))}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="mb-2 text-[20px] font-semibold">
          Size <span className="text-small font-normal text-bark">(drawn to scale)</span>
        </legend>
        <div className="hang">
          <div className="grid grid-cols-3 gap-2.5">
            {sizes.map((s) => {
              // the long side of the paper, at the same scale for all three
              const long = s.inches[1] * 1.35;
              return (
                <label key={s.id} className={`${option} flex flex-col items-center justify-end px-1 pt-4 pb-3 text-center`}>
                  <input type="radio" name="size" value={s.id} checked={size === s.id} onChange={() => setSize(s.id)} className="sr-only" />
                  <Framed
                    slug={slug}
                    decorative
                    sizes="150px"
                    className="frame-small"
                    style={{ width: `${(ratio > 1 ? long : long * ratio).toFixed(2)}cqi` }}
                  />
                  <span className="mt-3 leading-tight font-semibold whitespace-nowrap">{s.label}</span>
                  <span className="text-small tabular-nums">{rupees(priceOf(frame, s.id))}</span>
                </label>
              );
            })}
          </div>
        </div>
      </fieldset>

      <div className="mt-6 flex items-stretch gap-3">
        <QtyStepper qty={qty} onChange={setQty} label="Quantity" className="h-14" />
        <Button onClick={add} className="grow">
          Add to cart
        </Button>
      </div>

      <div role="status">
        {added && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-[4px] bg-sand px-4 py-3">
            <p className="leading-snug">
              <span className="font-semibold">Added to your cart</span>
              <br />
              <span className="text-small">{added}</span>
            </p>
            <ButtonLink href="/cart/" variant="quiet" className="decoration-current!">
              View cart
            </ButtonLink>
          </div>
        )}
      </div>
    </div>
  );
}
