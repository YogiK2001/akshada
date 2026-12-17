"use client";

import { useState } from "react";
import { type View } from "@/content/shop";
import { ProductPicture } from "./ProductPicture";

const views: { id: View; label: string }[] = [
  { id: "framed", label: "Framed" },
  { id: "plain", label: "The art" },
];

/** The product's two pictures: one large, both as buttons underneath. */
export function ProductGallery({ slug }: { slug: string }) {
  const [view, setView] = useState<View>("framed");
  return (
    <div>
      <div className="relative aspect-[6/7] overflow-hidden rounded-[var(--radius-mat)] bg-[#191412]">
        {views.map((v) => (
          <div
            key={v.id}
            aria-hidden={view !== v.id}
            className={`absolute inset-0 transition-opacity duration-300 ${view === v.id ? "opacity-100" : "opacity-0"}`}
          >
            <ProductPicture
              slug={slug}
              view={v.id}
              priority={v.id === "framed"}
              sizes="(min-width: 1280px) 570px, (min-width: 1024px) 50vw, 100vw"
              className={`h-full w-full ${v.id === "framed" ? "object-cover" : "object-contain"}`}
            />
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-3" role="group" aria-label="Pictures">
        {views.map((v) => (
          <button
            key={v.id}
            type="button"
            aria-pressed={view === v.id}
            onClick={() => setView(v.id)}
            className="group w-24 text-left text-small text-muted aria-pressed:text-ink"
          >
            <span className="block aspect-square overflow-hidden rounded-[var(--radius-mat)] border-2 border-transparent bg-[#191412] transition-colors group-hover:border-khaki group-aria-pressed:border-terracotta-deep">
              <ProductPicture slug={slug} view={v.id} sizes="96px" decorative className="h-full w-full object-cover" />
            </span>
            <span className="mt-1 block">{v.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
