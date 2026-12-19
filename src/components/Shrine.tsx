import Link from "next/link";
import { lowestPrice, rupees, shipping } from "@/content/shop";
import { asset, site } from "@/lib/site";

const wide = (w: number) => `${asset(`/scene/shrine-wide-${w}.webp`)} ${w}w`;
const tall = (w: number) => `${asset(`/scene/shrine-tall-${w}.webp`)} ${w}w`;

/**
 * The opening: Devotion in a stone niche, lit by oil lamps. The whole scene is a render (art-scene/) with the art in it.
 * Wide screens: the height sets the scale and the sides are cropped, so the niche stays on the centre line. Phones get their own taller scene.
 */
export function Shrine() {
  return (
    <section aria-labelledby="hero-h" className="relative -mt-[72px] overflow-clip bg-stone text-cream [--sill:26px] max-sm:aspect-[1080/2160] sm:h-[clamp(600px,100svh,1040px)] sm:[--sill:34px]">
      {/* the scene ends above a strip of bare stone, where the line about price and shipping stands */}
      <div className="absolute inset-x-0 top-0 bottom-(--sill)">
      <picture>
        <source media="(width < 40rem)" srcSet={[780, 1080].map(tall).join(", ")} sizes="100vw" />
        <img
          src={asset("/scene/shrine-wide-1920.webp")}
          srcSet={[1920, 2880].map(wide).join(", ")}
          sizes="max(100vw, 240svh)"
          width={2880}
          height={1200}
          alt="The framed art Devotion in a stone niche, garlanded with marigolds, above a row of burning oil lamps"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
      </picture>
      <picture>
        <source media="(width < 40rem)" srcSet={asset("/scene/shrine-tall-unlit.webp")} />
        <img src={asset("/scene/shrine-wide-unlit.webp")} alt="" aria-hidden="true" width={1440} height={600} className="unlit absolute inset-0 h-full w-full object-cover object-bottom" />
      </picture>

      {/* the picture in the niche is the link; its name stands on the wall beside the arch where there is room */}
      <Link
        href="/product/devotion/"
        aria-label={`Devotion, from ${rupees(lowestPrice)}`}
        className="group absolute top-[45.6%] left-1/2 h-[42.5%] w-[70%] -translate-x-1/2 sm:top-[40.1%] sm:h-[47%] sm:w-auto sm:aspect-[0.85]"
      >
        <span className="absolute bottom-[41%] left-[calc(100%+33%)] hidden whitespace-nowrap lg:block">
          <span className="block font-display text-[30px] leading-tight decoration-[1.5px] underline-offset-[7px] [text-shadow:0_1px_12px_rgb(20_10_4/0.9)] group-hover:underline">Devotion</span>
          <span className="block text-[18px] [text-shadow:0_1px_10px_rgb(20_10_4/0.9)]">From {rupees(lowestPrice)}</span>
        </span>
      </Link>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-5 bg-linear-to-t from-stone to-transparent" />
      </div>

      <h1
        id="hero-h"
        className="absolute inset-x-5 top-[80px] text-center text-[clamp(36px,10.6vw,66px)] leading-[1.1] text-lamp sm:top-[calc(72px+2.4svh)] sm:text-[clamp(36px,6.2vw,58px)] lg:text-hero lg:whitespace-nowrap"
      >
        {site.tagline}
      </h1>

      <p className="absolute inset-x-4 bottom-[10px] text-center text-[15.5px] leading-[1.35] font-medium sm:bottom-[14px] sm:text-lead">
        Framed art from {rupees(lowestPrice)}. <span className="whitespace-nowrap">{shipping}.</span>
      </p>
    </section>
  );
}
