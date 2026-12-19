import Link from "next/link";
import type { CSSProperties } from "react";
import { getProduct, lowestPrice, rupees } from "@/content/shop";
import { Framed } from "./Framed";

export type ShelfItem = {
  slug: string;
  /** its width on the shared shelf, relative to the others */
  fr: number;
  /** its place on the shared shelf, from 1 */
  col: number;
  /** the rendered width, for the picture's srcset */
  sizes: string;
  /** small screens, two to a row: "alone" has the row to itself, "first" starts a pair */
  row?: "alone" | "first";
};

/** Framed pictures standing on a stone shelf, each a link with its name and lowest price. From `from` up they share one shelf. */
export function Shelf({ items, from, gap, width, className = "" }: { items: ShelfItem[]; from: "sm" | "lg"; gap: string; width: string; className?: string }) {
  const cols = [...items].sort((a, b) => a.col - b.col).map((i) => `${i.fr}fr`).join(" ");
  const sm = from === "sm";
  return (
    <ul
      className={`shelf grid-cols-2 gap-x-5 ${
        sm
          ? "shelf-one-sm sm:[--moulding:clamp(10px,1.35vw,20px)] sm:mx-auto sm:w-[min(100%,var(--w))] sm:gap-x-[var(--gap)] sm:[grid-template-columns:var(--cols)]"
          : "shelf-one-lg lg:[--moulding:clamp(9px,1vw,15px)] sm:gap-x-12 lg:mx-auto lg:w-[min(100%,var(--w))] lg:gap-x-[var(--gap)] lg:[grid-template-columns:var(--cols)]"
      } ${className}`}
      style={{ "--cols": cols, "--gap": gap, "--w": width } as CSSProperties}
    >
      {items.map((it) => (
        <li
          key={it.slug}
          className={`${it.row ? "shelf-row" : ""} ${it.row === "alone" ? "col-span-2" : ""} ${sm ? "sm:row-start-1 sm:[grid-column:var(--col)]" : "lg:row-start-1 lg:[grid-column:var(--col)]"}`}
          style={{ "--col": it.col } as CSSProperties}
        >
          <Link href={`/product/${it.slug}/`} className="group">
            <span className={`stand hang ${!sm && it.row === "alone" ? "sm:max-lg:mx-auto sm:max-lg:w-[min(62%,480px)]" : ""}`}>
              <Framed slug={it.slug} sizes={it.sizes} className="transition-transform duration-500 ease-settle group-hover:-translate-y-1.5" />
            </span>
            <span className={`name flex flex-col items-center pt-4 text-center ${sm ? "pb-12 sm:pb-0" : "pb-12 lg:pb-0"}`}>
              <span className="font-display text-name decoration-kumkum decoration-[1.5px] underline-offset-[6px] group-hover:underline">{getProduct(it.slug)!.name}</span>
              <span className="text-[17px] leading-snug text-bark">From {rupees(lowestPrice)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
