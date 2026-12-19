"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cartCount, useCart } from "@/lib/cart";
import { nav, site } from "@/lib/site";

/** Sticky stone bar: the name, the sections of the shop (from 1024px; on phones they are in the footer) and the cart. Clear over the shrine until the page moves. */
export function Nav() {
  const { lines } = useCart();
  const count = cartCount(lines);
  const home = usePathname() === "/";
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const onScroll = () => setMoved(scrollY > 12);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 text-cream transition-colors duration-300 ${home && !moved ? "bg-transparent" : "bg-stone"}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="inline-flex min-h-11 items-center font-display text-[27px] leading-none" aria-label={`${site.name}, home`}>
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
            className="text-link gap-2.5 font-medium"
            aria-label={count ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart, empty"}
          >
            Cart
            <span className={`inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-[16px] leading-none font-semibold ${count ? "bg-lamp text-stone" : "border border-cream/50"}`}>
              {count}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
