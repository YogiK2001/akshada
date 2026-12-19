import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { BuyPanel } from "@/components/shop/BuyPanel";
import { ProductPicture } from "@/components/shop/ProductPicture";
import { FrameChoiceProvider, ProductStage } from "@/components/shop/ProductStage";
import { WallPiece } from "@/components/shop/WallPiece";
import { getProduct, kindLabel, lowestPrice, pictureOf, products, rupees } from "@/content/shop";
import { pageMeta } from "@/lib/meta";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return pageMeta(
    `${p.name} | Akshada Arts`,
    `${p.name}, framed, from ${rupees(lowestPrice)}. ${kindLabel[p.kind]} in two frames and three sizes, with free shipping all over India.`,
  );
}

const ratioOf = (slug: string) => {
  const { width, height } = pictureOf(slug, "plain");
  return width / height;
};

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const digital = p.kind === "digital-art";
  const more = products.filter((o) => o.kind === p.kind && o.slug !== p.slug);
  // two in a row on phones; with an odd number, the widest picture takes the last row to itself
  const alone = more.length % 2 ? more.reduce((a, b) => (ratioOf(b.slug) > ratioOf(a.slug) ? b : a)).slug : "";
  const group = digital ? { href: "/#digital-art", name: "digital art" } : { href: "/#paintings", name: "paintings" };

  return (
    <>
      <FrameChoiceProvider>
        <section aria-labelledby="name" className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(460px,41%)]">
          {/* the wall the picture hangs on: the same ground as its wall on the home page */}
          <div className={`flex items-center overflow-clip px-5 py-9 sm:px-10 lg:sticky lg:top-[72px] lg:h-[calc(100svh-72px)] lg:py-0 ${digital ? "bg-oxide" : "bg-lime-shade"}`}>
            <ProductStage slug={p.slug} />
          </div>
          <div className="px-5 pt-6 pb-14 sm:px-10 lg:max-w-[640px] lg:px-14 lg:pt-5 lg:pb-16">
            <Link href={group.href} className="text-link gap-2 font-medium text-ash hover:text-soot">
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
                <path d="M7 1 2 6l5 5M2 6h16" />
              </svg>
              All {group.name}
            </Link>
            <h1 id="name" className="mt-1 text-[clamp(44px,4.6vw,66px)] leading-none text-oxide">
              {p.name}
            </h1>
            <BuyPanel slug={p.slug} />
            <ProductPicture slug={p.slug} view="framed" sizes="(min-width: 1024px) 520px, 92vw" className="mt-12 h-auto w-full" />
          </div>
        </section>
      </FrameChoiceProvider>

      <section aria-labelledby="more-h" className={`${digital ? "bg-oxide text-lime" : "bg-turmeric"}`}>
        <div className="container-x py-14 lg:py-20">
          <h2 id="more-h" className="text-[clamp(34px,3.6vw,52px)] leading-none">
            More {group.name}
          </h2>
          {/* from 1024px one row, every picture the same height: each column is as wide as its picture's ratio */}
          <ul
            className="mt-8 grid grid-cols-2 items-end gap-x-5 gap-y-9 sm:gap-x-10 lg:mt-10 lg:gap-x-14 lg:[grid-template-columns:var(--row)]"
            style={{ "--row": more.map((o) => `${ratioOf(o.slug).toFixed(3)}fr`).join(" ") } as CSSProperties}
          >
            {more.map((o) => (
              <WallPiece key={o.slug} slug={o.slug} sizes="(min-width: 1024px) 34vw, 45vw" className={o.slug === alone ? "max-lg:order-last max-lg:col-span-2" : ""} />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
