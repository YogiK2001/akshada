import Link from "next/link";
import { nav, site, whatsappUrl } from "@/lib/site";

const phone = site.whatsapp.replace(/^(\d{2})(\d{5})(\d{5})$/, "+$1 $2 $3");

export function Footer() {
  return (
    <footer>
      <div className="kaavi" aria-hidden="true" />
      <div className="bg-oxide text-lime">
        <div className="container-x grid gap-x-16 gap-y-10 pt-14 pb-10 lg:grid-cols-[1fr_auto] lg:items-end lg:pt-20">
          <div>
            <p className="font-display text-title text-turmeric">{site.name}</p>
            {site.whatsapp && (
              <p className="mt-4 text-lead">
                Ask us anything on WhatsApp:{" "}
                <a
                  className="font-semibold whitespace-nowrap underline decoration-turmeric decoration-2 underline-offset-[6px] hover:text-turmeric"
                  href={whatsappUrl(`Namaste ${site.name}, `)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {phone}
                </a>
              </p>
            )}
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 lg:text-right">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link className="text-link font-medium" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-small text-lime/80">
            &copy; {site.year} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
