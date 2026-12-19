import type { CSSProperties } from "react";
import { ProductPicture } from "./ProductPicture";

/** The art itself, whole, in a drawn black frame. Needs a parent with the class "hang" (the moulding follows its width). */
export function Framed({
  slug,
  sizes,
  priority,
  decorative,
  glass,
  className = "",
  style,
}: {
  slug: string;
  sizes: string;
  priority?: boolean;
  decorative?: boolean;
  /** true: light on the glass (Classic); false: matte (Premium); leave out where the finish is not being shown */
  glass?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={`frame ${className}`} style={style}>
      <ProductPicture slug={slug} view="plain" sizes={sizes} priority={priority} decorative={decorative} />
      {glass !== undefined && <span aria-hidden="true" className={`glare ${glass ? "opacity-100" : "opacity-0"}`} />}
    </span>
  );
}
