import type { CSSProperties } from "react";
import { ProductPicture } from "@/components/shop/ProductPicture";
import { WallPiece } from "@/components/shop/WallPiece";
import { frames, lowestPrice, rupees, shipping, sizes } from "@/content/shop";
import { orderMessage } from "@/lib/order";
import { site } from "@/lib/site";

const lit = (ms: number) => ({ "--lit": `${ms}ms` }) as CSSProperties;

const steps = [
  { title: "Choose a picture", text: "Open any digital art or painting on the wall." },
  { title: "Pick its frame and size", text: "The price follows your choice. Add it to your cart." },
  { title: "Send the cart on WhatsApp", text: "Your order is already written out. Add your name and address, then press send." },
];

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-h" className="bg-oxide text-lime">
        <div className="container-x pt-5 pb-16 lg:pt-6 lg:pb-20">
          <div className="hang">
            <h1 id="hero-h" className="text-hero text-turmeric lg:text-lintel lg:whitespace-nowrap">
              {site.tagline}
            </h1>
          </div>
          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-7 lg:mt-7">
            <p className="text-lead font-medium lg:order-2">
              Framed art from {rupees(lowestPrice)}. <span className="whitespace-nowrap">{shipping}.</span>
            </p>
            <h2 id="digital-art" className="w-full text-[clamp(34px,3.2vw,46px)] leading-none lg:w-auto">
              Digital Art
            </h2>
          </div>

          {/* from 1024px: the tall Devotion on the right, the other three beside it, both halves the same height */}
          <ul className="lamp mt-7 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-8 lg:grid-cols-[1.16fr_0.84fr_2.18fr] lg:gap-x-12 lg:gap-y-11">
            <WallPiece slug="devotion" priority sizes="(min-width: 1440px) 625px, (min-width: 1024px) 45vw, (min-width: 640px) 45vw, 92vw" className="lg:col-start-3 lg:row-span-2 lg:row-start-1" style={lit(0)} />
            <WallPiece slug="longing" sizes="(min-width: 1440px) 250px, (min-width: 1024px) 18vw, (min-width: 640px) 45vw, 92vw" className="lg:col-start-2 lg:row-start-1" style={lit(280)} />
            <WallPiece slug="grace-lotus" sizes="(min-width: 1440px) 345px, (min-width: 1024px) 25vw, (min-width: 640px) 45vw, 92vw" className="lg:col-start-1 lg:row-start-1" style={lit(420)} />
            <WallPiece slug="grace-light" sizes="(min-width: 1440px) 640px, (min-width: 1024px) 45vw, (min-width: 640px) 45vw, 92vw" className="lg:col-span-2 lg:col-start-1 lg:row-start-2" style={lit(140)} />
          </ul>
        </div>
      </section>

      <div className="kaavi" aria-hidden="true" />

      <section aria-labelledby="paintings" className="bg-lime">
        <div className="container-x grid gap-x-16 gap-y-10 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div>
            <h2 id="paintings" className="text-title text-oxide">
              Paintings
            </h2>
            <ul className="mt-8 lg:mt-10">
              <WallPiece slug="devi-lotus" sizes="(min-width: 1440px) 640px, (min-width: 1024px) 45vw, 92vw" />
            </ul>
          </div>
          <ul className="grid grid-cols-2 content-between gap-x-5 gap-y-10 sm:gap-x-10 lg:gap-x-14 lg:pt-3">
            {["hanuman", "naga", "devi-radiance", "kalbhairava"].map((slug) => (
              <WallPiece key={slug} slug={slug} sizes="(min-width: 1440px) 280px, (min-width: 1024px) 20vw, 45vw" />
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="prices" className="grid bg-turmeric lg:grid-cols-2">
        <div className="aspect-[5/4] overflow-hidden bg-soot lg:aspect-auto lg:h-full lg:min-h-[640px]">
          <ProductPicture slug="devi-lotus" view="framed" sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover object-[50%_62%]" />
        </div>
        <div className="flex flex-col justify-center px-5 py-14 sm:px-10 lg:max-w-[720px] lg:px-16 lg:py-20">
          <h2 id="prices" className="text-title">
            Frames and prices
          </h2>
          <table className="mt-8 w-full table-fixed border-collapse lg:mt-10">
            <thead>
              <tr className="border-b-2 border-soot text-left align-bottom">
                <td className="w-[27%] lg:w-[30%]" />
                {frames.map((f) => (
                  <th key={f.id} scope="col" className="pr-3 pb-4 align-top font-normal">
                    <span className="block text-[19px] leading-tight font-bold lg:text-[21px]">{f.name}</span>
                    <span className="mt-1 block text-small">{f.detail}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizes.map((s) => (
                <tr key={s.id} className="border-b border-soot/45 last:border-0">
                  <th scope="row" className="py-4 text-left font-semibold">
                    <span className="flex items-center gap-4">
                      <span className="hidden w-[42px] justify-center sm:flex">
                        <span aria-hidden="true" className="block border-[3px] border-soot" style={{ width: s.inches[0] * 3.4, height: s.inches[1] * 3.4 }} />
                      </span>
                      <span className="whitespace-nowrap">{s.label}</span>
                    </span>
                  </th>
                  {frames.map((f) => (
                    <td key={f.id} className="py-4 font-display text-[30px] leading-none lg:text-[40px]">
                      {rupees(f.prices[s.id])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 text-lead font-semibold">{shipping}.</p>
        </div>
      </section>

      <section aria-labelledby="how-to-order" className="bg-lime">
        <div className="container-x grid gap-x-20 gap-y-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <h2 id="how-to-order" className="text-title text-oxide">
              How to order
            </h2>
            <ol className="mt-9 grid gap-8">
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[52px_1fr] lg:grid-cols-[76px_1fr]">
                  <span aria-hidden="true" className="font-display text-[52px] leading-[0.8] text-oxide lg:text-[68px]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[24px] leading-tight font-bold">{s.title}</h3>
                    <p className="mt-1.5 max-w-[44ch] text-ash">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <figure className="lg:col-span-5 lg:pt-3">
            <div className="relative mr-3 max-w-[460px] lg:ml-auto rounded-[14px] rounded-tr-none bg-[#d8f3c9] px-6 py-5 text-[17px] leading-[1.45] whitespace-pre-line after:absolute after:top-0 after:-right-3 after:h-4 after:w-3 after:bg-[#d8f3c9] after:[clip-path:polygon(0_0,100%_0,0_100%)]">
              {orderMessage([{ slug: "devotion", frame: "premium", size: "10x12", qty: 1 }])}
            </div>
            <figcaption className="mt-4 mr-3 max-w-[460px] text-small lg:ml-auto text-ash">The message your cart writes for you.</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
