import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { BuyPanel } from "@/components/shop/BuyPanel";
import { ProductGallery } from "@/components/shop/ProductGallery";
import { ProductTile } from "@/components/shop/ProductTile";
import { getProduct, kindLabel, lowestPrice, products, rupees } from "@/content/shop";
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

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  // four others, the same kind first
  const more = [...products.filter((o) => o.kind === p.kind), ...products.filter((o) => o.kind !== p.kind)].filter((o) => o.slug !== p.slug).slice(0, 4);
  const back = p.kind === "painting" ? { href: "/#paintings", label: "All paintings" } : { href: "/#digital-art", label: "All digital art" };

  return (
    <>
      <Container as="section" className="pt-4 pb-16 lg:pt-6 lg:pb-24">
        <Link href={back.href} className="link-quiet link-nav mb-3 text-[16px] text-muted hover:text-ink">
          <span aria-hidden="true" className="mr-2">
            ←
          </span>
          {back.label}
        </Link>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProductGallery slug={p.slug} />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-muted">{kindLabel[p.kind]}</p>
            <h1 className="mt-1 text-h2 text-khaki-deep">{p.name}</h1>
            <BuyPanel slug={p.slug} />
          </div>
        </div>
      </Container>
      <Section tone="sand" labelledBy="more-h">
        <h2 id="more-h" className="mb-8 text-h3">
          More from the shop
        </h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {more.map((o) => (
            <ProductTile key={o.slug} product={o} sizes="(min-width: 1024px) 270px, 45vw" />
          ))}
        </ul>
      </Section>
    </>
  );
}
