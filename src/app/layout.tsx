import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Mukta, Tiro_Devanagari_Sanskrit } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { asset, site } from "@/lib/site";

/* Tiro Devanagari Sanskrit was drawn for setting Sanskrit scripture; Mukta is by Ek Type, Mumbai */
const tiro = Tiro_Devanagari_Sanskrit({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-tiro" });
const mukta = Mukta({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--font-mukta" });

/* the rendered surfaces, for globals.css: the base path is only known here */
const surfaces = Object.fromEntries(["plaster", "shelf", "frame"].map((n) => [`--img-${n}`, `url(${asset(`/scene/${n}.webp`)})`])) as CSSProperties;

const title = "Akshada Arts | Framed devotional digital art and paintings";
const description =
  "A little touch of devotion for your space. Framed digital art and paintings from ₹499, with free shipping all over India.";

/** Set NEXT_PUBLIC_SITE_URL (e.g. https://example.com) at build time once the domain is known. */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  openGraph: { title, description, type: "website" },
  // a draft build (npm run deploy:draft) stays out of search results
  ...(process.env.SITE_DRAFT ? { robots: { index: false } } : {}),
  icons: { icon: asset("/favicon.svg") },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1b110b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${tiro.variable} ${mukta.variable}`} style={surfaces}>
      <head>
        {/* the share image as a plain tag: page metadata replaces openGraph wholesale, this survives on every page */}
        <meta property="og:image" content={siteUrl ? `${siteUrl}${asset("/share.jpg")}` : asset("/share.jpg")} />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-lamp focus:px-5 focus:py-3 focus:font-semibold focus:text-stone"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
