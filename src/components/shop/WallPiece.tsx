import Link from "next/link";
import type { CSSProperties } from "react";
import { getProduct, lowestPrice, rupees } from "@/content/shop";
import { Framed } from "./Framed";

/** A product hanging on the wall: the framed art, its name and its lowest price, all one link. */
export function WallPiece({
  slug,
  sizes,
  priority,
  className = "",
  style,
}: {
  slug: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const p = getProduct(slug)!;
  return (
    <li className={`hang ${className}`} style={style}>
      <Link href={`/product/${slug}/`} className="group block">
        <Framed
          slug={slug}
          sizes={sizes}
          priority={priority}
          className="transition-transform duration-500 ease-settle group-hover:-translate-y-1.5 group-active:translate-y-0"
        />
        <span className="mt-4 flex items-baseline justify-between gap-x-4 @max-[230px]:flex-col">
          <span className="font-display text-name underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors group-hover:decoration-current">
            {p.name}
          </span>
          <span className="text-[17px] font-medium">From {rupees(lowestPrice)}</span>
        </span>
      </Link>
    </li>
  );
}
