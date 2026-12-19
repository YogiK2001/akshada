import { Heading } from "@/components/Kolam";
import { ProductPicture } from "@/components/shop/ProductPicture";
import { Shelf } from "@/components/shop/Shelf";
import { Shrine } from "@/components/Shrine";
import { frames, rupees, shipping, sizes } from "@/content/shop";
import { orderMessage } from "@/lib/order";

const steps = [
  { title: "Choose a picture", text: "Open any digital art or painting." },
  { title: "Pick its frame and size", text: "The price follows your choice. Add it to your cart." },
  { title: "Send the cart on WhatsApp", text: "Your order is already written out. Add your name and address, then press send." },
];

export default function Home() {
  return (
    <>
      <Shrine />

      <section aria-labelledby="digital-art" className="wall-plaster overflow-x-clip">
        <div className="container-x pt-16 pb-10 lg:pt-24 lg:pb-28">
          <Heading id="digital-art">Digital Art</Heading>
          <Shelf
            from="sm"
            width="960px"
            gap="12%"
            className="mt-10 lg:mt-12"
            items={[
              { slug: "grace-lotus", fr: 470, col: 1, row: "alone", sizes: "(min-width: 1024px) 470px, (min-width: 640px) 45vw, 90vw" },
              { slug: "longing", fr: 367, col: 2, row: "alone", sizes: "(min-width: 1024px) 370px, (min-width: 640px) 35vw, 90vw" },
            ]}
          />
          <Shelf
            from="sm"
            width="1110px"
            gap="10%"
            className="sm:mt-16 lg:mt-20"
            items={[
              { slug: "devotion", fr: 377, col: 1, row: "alone", sizes: "(min-width: 1024px) 380px, (min-width: 640px) 33vw, 90vw" },
              { slug: "grace-light", fr: 622, col: 2, row: "alone", sizes: "(min-width: 1024px) 625px, (min-width: 640px) 55vw, 90vw" },
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="paintings" className="wall-sand overflow-x-clip">
        <div className="container-x pt-16 pb-10 lg:pt-24 lg:pb-28">
          <Heading id="paintings">Paintings</Heading>
          <Shelf
            from="lg"
            width="1312px"
            gap="3.2%"
            className="mt-10 lg:mt-12"
            items={[
              { slug: "devi-lotus", fr: 330, col: 3, row: "alone", sizes: "(min-width: 1024px) 320px, 90vw" },
              { slug: "hanuman", fr: 226, col: 2, row: "first", sizes: "(min-width: 1024px) 220px, 44vw" },
              { slug: "naga", fr: 196, col: 1, sizes: "(min-width: 1024px) 190px, 44vw" },
              { slug: "devi-radiance", fr: 226, col: 4, row: "first", sizes: "(min-width: 1024px) 235px, 44vw" },
              { slug: "kalbhairava", fr: 196, col: 5, sizes: "(min-width: 1024px) 200px, 44vw" },
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="prices" className="bg-earth text-cream lg:grid lg:grid-cols-2">
        <div className="aspect-[5/4] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[660px]">
          <ProductPicture slug="devi-lotus" view="framed" sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover object-[50%_62%]" />
        </div>
        <div className="flex flex-col justify-center px-5 py-14 sm:px-10 lg:max-w-[720px] lg:px-16 lg:py-20">
          <h2 id="prices" className="text-title text-lamp">
            Frames and prices
          </h2>
          <table className="mt-7 w-full table-fixed border-collapse lg:mt-9">
            <thead>
              <tr className="border-b border-brass text-left align-bottom">
                <td className="w-[27%] lg:w-[30%]" />
                {frames.map((f) => (
                  <th key={f.id} scope="col" className="pr-3 pb-4 align-top font-normal">
                    <span className="block text-[19px] leading-tight font-semibold lg:text-[21px]">{f.name}</span>
                    <span className="mt-1 block text-small text-cream/80">{f.detail}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizes.map((s) => (
                <tr key={s.id} className="border-b border-brass/40 last:border-0">
                  <th scope="row" className="py-4 text-left font-medium">
                    <span className="flex items-center gap-4">
                      <span className="hidden w-[42px] justify-center sm:flex">
                        <span aria-hidden="true" className="block border-2 border-brass" style={{ width: s.inches[0] * 3.4, height: s.inches[1] * 3.4 }} />
                      </span>
                      <span className="whitespace-nowrap">{s.label}</span>
                    </span>
                  </th>
                  {frames.map((f) => (
                    <td key={f.id} className="py-4 font-display text-[30px] leading-none lg:text-[38px]">
                      {rupees(f.prices[s.id])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-5 text-lead font-medium text-lamp">{shipping}.</p>
        </div>
      </section>

      <section aria-labelledby="how-to-order" className="wall-plaster">
        <div className="container-x py-16 lg:py-24">
          <Heading id="how-to-order">How to order</Heading>
          <div className="mx-auto mt-11 grid max-w-[1080px] gap-x-20 gap-y-12 lg:mt-14 lg:grid-cols-[1fr_420px] lg:items-center">
            <ol className="grid gap-9">
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[48px_1fr] lg:grid-cols-[72px_1fr]">
                  <span aria-hidden="true" className="font-display text-[50px] leading-[0.82] text-kumkum lg:text-[64px]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[23px] leading-tight font-semibold">{s.title}</h3>
                    <p className="mt-1.5 max-w-[42ch] text-bark">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <figure>
              <div className="relative mr-3 rounded-[12px] rounded-tr-none bg-paper px-6 py-5 text-[17px] leading-[1.45] whitespace-pre-line shadow-[0_1px_2px_rgb(60_30_8/0.2),0_10px_26px_-12px_rgb(60_30_8/0.35)] after:absolute after:top-0 after:-right-3 after:h-4 after:w-3 after:bg-paper after:[clip-path:polygon(0_0,100%_0,0_100%)]">
                {orderMessage([{ slug: "devotion", frame: "premium", size: "10x12", qty: 1 }])}
              </div>
              <figcaption className="mt-4 mr-3 text-center text-small text-bark">The message your cart writes for you.</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
