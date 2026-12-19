import Link from "next/link";
import { asset, nav, site, whatsappUrl } from "@/lib/site";

const phone = site.whatsapp.replace(/^(\d{2})(\d{5})(\d{5})$/, "+$1 $2 $3");

/** The foot of the shrine: the row of lamps again, the kolam painted on the stone under them, and the words on the stone. */
export function Footer() {
  return (
    <footer className="relative overflow-clip bg-stone text-cream">
      <div aria-hidden="true" className="absolute top-0 left-1/2 w-[max(1100px,100%)] -translate-x-1/2 after:absolute after:inset-0 after:bg-linear-to-b after:from-transparent after:from-55% after:to-stone">
        <img
          src={asset("/scene/ledge-1440.webp")}
          srcSet={`${asset("/scene/ledge-1440.webp")} 1440w, ${asset("/scene/ledge-2880.webp")} 2880w`}
          sizes="max(1100px, 100vw)"
          width={2880}
          height={900}
          alt=""
          loading="lazy"
          className="block h-auto w-full"
        />
      </div>
      <div className="container-x relative flex flex-col items-center pt-[max(246px,22vw)] pb-9 text-center">
        <p className="font-display text-title text-lamp">{site.name}</p>
        <p className="mt-3 text-lead">
          Ask us anything on WhatsApp:{" "}
          <a
            className="font-semibold whitespace-nowrap underline decoration-brass decoration-[1.5px] underline-offset-[6px] hover:text-lamp"
            href={whatsappUrl(`Namaste ${site.name}, `)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {phone}
          </a>
        </p>
        <nav aria-label="Footer" className="mt-7">
          <ul className="grid grid-cols-2 gap-x-10 sm:flex sm:flex-wrap sm:justify-center">
            {nav.map((l) => (
              <li key={l.href}>
                <Link className="text-link" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-7 text-small text-cream/75">
          &copy; {site.year} {site.name}
        </p>
      </div>
    </footer>
  );
}
