"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { cartCount, useCart } from "@/lib/cart";
import { nav, site } from "@/lib/site";

/** Sticky top bar: logo, the sections of the shop (from 1024px; on phones they are in the footer) and the cart. */
export function Nav() {
  const { lines } = useCart();
  const count = cartCount(lines);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-cream/95 transition-colors duration-300 ${scrolled ? "border-line" : "border-transparent"}`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="inline-flex min-h-11 items-center text-ink" aria-label={`${site.name}, home`}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-quiet link-nav text-[16px] text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/cart/"
          className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-btn)] border border-ink/25 px-4 text-[16px] font-medium leading-none text-ink transition-colors hover:border-ink"
          aria-label={count ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart, empty"}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M4 7h12l-.8 10H4.800z" />
            <path d="M7 9V5.500a3 3 0 0 1 6 0V9" />
          </svg>
          Cart
          {count > 0 && (
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-terracotta-deep px-1.5 text-[14px] text-cream">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
