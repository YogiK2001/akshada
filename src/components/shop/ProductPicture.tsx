import { getProduct, pictureOf, type View } from "@/content/shop";
import { asset } from "@/lib/site";

/** One of a product's two pictures. sizes: the real rendered width; className sets how it fills its frame. */
export function ProductPicture({
  slug,
  view,
  sizes,
  priority = false,
  decorative = false,
  className = "",
}: {
  slug: string;
  view: View;
  sizes: string;
  priority?: boolean;
  /** true when text beside the picture already names it */
  decorative?: boolean;
  className?: string;
}) {
  const p = getProduct(slug)!;
  const pic = pictureOf(slug, view);
  const src = (w: number) => asset(`/art/${slug}-${view}-${w}.webp`);
  const alt = decorative ? "" : view === "framed" ? `${p.name} in a black frame on a wooden table: ${p.shows}` : `${p.name}: ${p.shows}`;
  return (
    <img
      src={src(pic.sizes[0])}
      srcSet={pic.sizes.map((w) => `${src(w)} ${w}w`).join(", ")}
      sizes={sizes}
      width={pic.width}
      height={pic.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className={className}
    />
  );
}
