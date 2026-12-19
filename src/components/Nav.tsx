"use client";

import Link from "next/link";
import { cartCount, useCart } from "@/lib/cart";
import { nav, site } from "@/lib/site";

/** Sticky bar on oxide: the name, the sections of the shop (from 1024px; on phones they are in the footer) and the cart. */
export function Nav() {
  const { lines } = useCart();
  const count = cartCount(lines);

  return (
    <header className="sticky top-0 z-40 bg-oxide text-lime">
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="inline-flex min-h-11 items-center font-display text-[28px] leading-none" aria-label={`${site.name}, home`}>
          {site.name}
        </Link>

        <div className="flex items-center gap-9">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-link font-medium">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href="/cart/"
            className="text-link gap-2.5 font-semibold"
            aria-label={count ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart, empty"}
          >
            Cart
            <span
              className={`inline-flex h-8 min-w-8 items-center justify-center px-2 text-[17px] leading-none ${count ? "bg-turmeric text-soot" : "border-2 border-lime/45"}`}
            >
              {count}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
