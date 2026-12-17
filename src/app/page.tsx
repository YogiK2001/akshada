import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { ProductPicture } from "@/components/shop/ProductPicture";
import { ProductTile } from "@/components/shop/ProductTile";
import { frames, lowestPrice, products, rupees, shipping, sizes } from "@/content/shop";
import { site } from "@/lib/site";

const digital = products.filter((p) => p.kind === "digital-art");
const paintings = products.filter((p) => p.kind === "painting");

const steps = [
  { title: "Choose your art", text: "Open any digital art or painting you like." },
  { title: "Pick a frame and size", text: "The price changes with your choice. Add it to your cart." },
  { title: "Send it on WhatsApp", text: "Your cart becomes a message to us. Add your address and press send." },
];

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-h">
        <Container className="grid items-center gap-8 pt-6 pb-16 sm:grid-cols-2 lg:grid-cols-12 lg:pt-8 lg:pb-24">
          <div className="lg:col-span-6">
            <h1 id="hero-h" className="text-[clamp(40px,5.2vw,72px)] leading-[1.06] text-khaki-deep">
              {site.tagline}
            </h1>
            <p className="mt-5 max-w-[34ch] text-lead text-muted">
              Framed digital art and paintings from {rupees(lowestPrice)}. {shipping}.
            </p>
            <ButtonLink href="#digital-art" className="mt-8">
              Shop the art
            </ButtonLink>
          </div>
          <div className="aspect-[6/5] overflow-hidden rounded-[var(--radius-mat)] bg-[#191412] sm:aspect-[6/7] lg:col-span-5 lg:col-start-8">
            <ProductPicture
              slug="devotion"
              view="framed"
              priority
              sizes="(min-width: 1280px) 470px, (min-width: 640px) 45vw, 100vw"
              className="h-full w-full object-cover object-[50%_72%]"
            />
          </div>
        </Container>
      </section>

      <Section tone="sand" id="digital-art" labelledBy="digital-h">
        <h2 id="digital-h" className="mb-8 text-h2 sm:mb-10">
          Digital Art
        </h2>
        <Reveal as="ul" stagger className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {digital.map((p) => (
            <ProductTile key={p.slug} product={p} sizes="(min-width: 1024px) 270px, 45vw" />
          ))}
        </Reveal>
      </Section>

      <Section id="paintings" labelledBy="paintings-h">
        <h2 id="paintings-h" className="mb-8 text-h2 sm:mb-10">
          Paintings
        </h2>
        {/* five: one wide and two pairs on phones, two and three from 1024px */}
        <Reveal as="ul" stagger className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-6 lg:gap-y-12">
          {paintings.map((p, i) => (
            <ProductTile
              key={p.slug}
              product={p}
              className={i === 0 ? "col-span-2 lg:col-span-3" : i === 1 ? "lg:col-span-3" : "lg:col-span-2"}
              sizes={i < 2 ? "(min-width: 1024px) 570px, 90vw" : "(min-width: 1024px) 370px, 45vw"}
            />
          ))}
        </Reveal>
      </Section>

      <Section tone="sand" id="prices" labelledBy="prices-h">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 sm:mb-10">
          <h2 id="prices-h" className="text-h2">
            Frames and prices
          </h2>
          <p className="text-lead text-muted">{shipping}.</p>
        </div>
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          {frames.map((f) => (
            <div key={f.id} className="rounded-[var(--radius-mat)] bg-cream p-6 sm:p-8">
              <h3 className="text-h3">{f.name}</h3>
              <p className="mt-1 text-muted">{f.detail}</p>
              <dl className="mt-5">
                {sizes.map((s) => (
                  <div key={s.id} className="flex items-baseline justify-between border-t border-line py-3">
                    <dt>{s.label}</dt>
                    <dd className="font-serif text-[22px] leading-tight tabular-nums">{rupees(f.prices[s.id])}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Section>

      <Section id="how-to-order" labelledBy="order-h">
        <h2 id="order-h" className="mb-8 text-h2 sm:mb-10">
          How to order
        </h2>
        <ol className="grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-line pt-5">
              <h3 className="text-h3">
                {i + 1}. {s.title}
              </h3>
              <p className="mt-2 max-w-[36ch] text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
