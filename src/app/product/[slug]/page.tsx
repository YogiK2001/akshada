import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Heading } from "@/components/Kolam";
import { BuyPanel } from "@/components/shop/BuyPanel";
import { ProductPicture } from "@/components/shop/ProductPicture";
import { FrameChoiceProvider, ProductStage } from "@/components/shop/ProductStage";
import { Shelf, type ShelfItem } from "@/components/shop/Shelf";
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
  // on the shelf every picture is the same height, so each is as wide as its ratio
  const ordered = [...more.filter((o) => o.slug !== alone), ...more.filter((o) => o.slug === alone)];
  const shelf = ordered.map((o, i): ShelfItem => ({
    slug: o.slug,
    fr: Number(ratioOf(o.slug).toFixed(3)),
    col: more.indexOf(o) + 1,
    row: o.slug === alone ? "alone" : i % 2 ? undefined : "first",
    sizes: "(min-width: 1024px) 34vw, 45vw",
  }));
  const wall = digital ? "wall-plaster" : "wall-sand";
  const group = digital ? { href: "/#digital-art", name: "digital art" } : { href: "/#paintings", name: "paintings" };

  return (
    <>
      <FrameChoiceProvider>
        <section aria-labelledby="name" className={`${wall} lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(480px,42%)]`}>
          {/* the same wall as its group on the home page */}
          <div className="flex items-center overflow-clip pt-9 lg:sticky lg:top-[72px] lg:h-[calc(100svh-72px)] lg:pt-6">
            <ProductStage slug={p.slug} />
          </div>
          <div className="bg-paper px-5 pt-6 pb-14 sm:px-10 lg:px-14 lg:pt-5 lg:pb-16">
            <Link href={group.href} className="text-link gap-2 font-medium text-bark hover:text-ink">
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" focusable="false">
                <path d="M7 1 2 6l5 5M2 6h16" />
              </svg>
              All {group.name}
            </Link>
            <h1 id="name" className="mt-1 text-[clamp(44px,4.6vw,66px)] leading-[1.05] text-kumkum">
              {p.name}
            </h1>
            <BuyPanel slug={p.slug} />
            <ProductPicture slug={p.slug} view="framed" sizes="(min-width: 1024px) 520px, 92vw" className="mt-12 h-auto w-full" />
          </div>
        </section>
      </FrameChoiceProvider>

      <section aria-labelledby="more-h" className={`overflow-x-clip ${wall}`}>
        <div className="container-x pt-14 pb-6 lg:pt-20 lg:pb-24">
          <Heading id="more-h">{`More ${group.name}`}</Heading>
          <Shelf from="lg" width={`${Math.round(more.reduce((w, o) => w + ratioOf(o.slug), 0) * 330 + (more.length - 1) * 70)}px`} gap="5%" className="mt-9 lg:mt-12" items={shelf} />
        </div>
      </section>
    </>
  );
}
