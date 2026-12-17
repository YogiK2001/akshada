import Link from "next/link";
import { Logo } from "./Logo";
import { shipping } from "@/content/shop";
import { nav, site, whatsappUrl } from "@/lib/site";

const linkCls = "link-quiet link-nav text-cream/85 hover:text-cream";

/** On ink: the name, the sections, WhatsApp (once the number is set) and the copyright line. */
export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="container-x py-12 sm:py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" className="inline-flex min-h-11 items-center text-cream" aria-label={`${site.name}, home`}>
            <Logo />
          </Link>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-8 sm:flex sm:flex-wrap">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link className={linkCls} href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
              {site.whatsapp && (
                <li>
                  <a className={linkCls} href={whatsappUrl(`Namaste ${site.name}, `)} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </li>
              )}
            </ul>
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-khaki/25 pt-6 text-small text-cream/75 sm:flex-row sm:justify-between">
          <p>
            &copy; {site.year} {site.name}
          </p>
          <p>{shipping}</p>
        </div>
      </div>
    </footer>
  );
}
