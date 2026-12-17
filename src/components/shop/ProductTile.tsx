import Link from "next/link";
import { lowestPrice, rupees, type Product } from "@/content/shop";
import { ProductPicture } from "./ProductPicture";

/** A linked product: the framed picture, the art itself on hover, the name and the lowest price. */
export function ProductTile({ product, sizes, className = "" }: { product: Product; sizes: string; className?: string }) {
  return (
    <li className={className} data-reveal-item>
      <Link href={`/product/${product.slug}/`} className="group block">
        <div className="relative aspect-[6/7] overflow-hidden rounded-[var(--radius-mat)] bg-[#191412]">
          <ProductPicture
            slug={product.slug}
            view="framed"
            sizes={sizes}
            // closer on the frame than the photo is: the art reads at tile size, and the wide frames still fit
            className="h-full w-full origin-[52%_60%] scale-125 object-cover"
          />
          <div className="absolute inset-0 hidden bg-[#191412] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)]:block">
            <ProductPicture slug={product.slug} view="plain" sizes={sizes} decorative className="h-full w-full object-contain" />
          </div>
        </div>
        <div className="mt-3 flex flex-col gap-x-4 sm:mt-4 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-[20px] leading-snug group-hover:text-terracotta-deep">{product.name}</h3>
          <p className="text-[16px] text-muted">From {rupees(lowestPrice)}</p>
        </div>
      </Link>
    </li>
  );
}
