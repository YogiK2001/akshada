# Akshada: design direction (branch `redesign`)

The site sells one thing: Akshada's hand-painted devotional originals and private commissions, from a studio in Pune. The paintings are the product and the attraction. The design's job is to show them whole, large and calm, the way they would hang on a lamp-lit wall, and to make "commission a painting" one tap away.

Feel: a quiet ashram gallery. Cream walls, old temple-wood brown, sindoor terracotta, a little khaki line-art. Clean and sleek, but with one or two moments that stop the scroll.

## Why this rewrite

The previous pass used a kit that locks every section to exactly one or two screen heights. That caused the defects the client saw. All of these must be gone:

1. Whole screens of empty space (after the statement, in the steps, an empty last screen on every page).
2. Content overflowing its section and overlapping the next one (works page at 1366: tiles run under the statement text).
3. Paintings cropped until unreadable (hero on phones shows only sky; the footer strip; thin bands).
4. Paintings used as random decoration on pages they do not belong to (a Devi painting beside a note on Shiva).
5. Headings written for a checker, not a person ("Paintings in series one to three", "Naga paintings", "More paintings to look at").
6. Commission buttons in places they do not belong (a journal article's header).
7. The ashram character lost: no conch, no feather, no wave rule, no deep brown close.
8. An odd phone grid (two small tiles, then one wide one) and a floating filter block on the works page.

## Hard rules

- **No kit.** Remove `public/assets/` (the tasteskill kit), `src/components/kit/`, `KitBoot`, the `data-type` / `page-type` / `site-kind` attributes and metas, and every kit class. Style with Tailwind 4 (`@theme` tokens in `src/app/globals.css`) and small React components. Use `next/link` for internal links again.
- **Natural heights.** No section has a fixed or minimum screen height, except the home hero, which may use `min-height` up to about 88svh on wide screens only. Content sets the height; padding sets the rhythm.
- **Paintings are shown whole.** Default is the full painting at its own aspect ratio (width and height are in `src/content/art-manifest.json`). Never tint, desaturate, overlay text on, or cut a painting into a thin band. A crop is allowed only for small thumbnails (nav, list rows), and must use the painting's `focus` from `src/content/artworks.ts`.
- **A painting appears only where it belongs:** its own tile or page, its series, or a page whose text is about it.
- **Nothing invented.** No press, exhibitions, prices, awards, reviews, client names, delivery promises or dates beyond what is in `src/content/*` and `src/lib/site.ts`. Contacts stay placeholders (`hello@akshada.example`; WhatsApp number empty).
- **No slop:** no eyebrow labels in uppercase mono, no 01/02/03 counters, no gradients, no glow, no decorative particles, no em dashes in copy.

## Tokens

Colours:
- `cream` #faf6ee: page ground
- `sand` #f1e8d8: alternate ground, mats behind paintings
- `ink` #2d2520: text, and the dark ground (statement band, footer)
- `muted` #6b5d4a: secondary text (4.5:1 or more on cream and sand; never for body copy smaller than 16px on sand without checking contrast)
- `terracotta` #c84a2e: the one accent: primary buttons, links on hover, one highlighted phrase
- `khaki` #c5b48f: line-art motifs, hairlines on the dark ground
- `gold` #d49b3e: tiny accents only (a dot, a rule end)
- hairline on light: `ink` at 12% opacity

Type (load with `next/font/google`, `display: swap`):
- Display: Source Serif 4, weight 400, tracking -0.02em, `text-wrap: balance`
- Text: Libre Franklin 400/500
- Scale: h1 clamp(40px, 6vw, 84px) / 1.04; h2 clamp(30px, 3.6vw, 52px) / 1.1; h3 22 to 26px / 1.25; lead 19 to 22px / 1.5; body 17px / 1.65; small 14px. Nothing below 13px.
- Measure: body copy at most 65ch.

Space and grid:
- Container: max-width 1280px, side padding 20px (phone), 40px (tablet), 64px (desktop). Left and right edges equal on every section.
- Section padding block: clamp(72px, 9vw, 136px). Dark bands the same. Consecutive sections on the same ground share one gap, not two.
- 12-column grid, 24px gutter (16px on phones).
- Radius: 6px on paintings' mats and inputs, 999px never. Buttons 8px.

## Components (shared, in `src/components/`)

- `Container`, `Section` (props: `tone="cream" | "sand" | "ink"`, `id`, `labelledBy`).
- `Button` / `ButtonLink`: `primary` (terracotta, cream text), `secondary` (hairline outline), `quiet` (text link with an underline that draws on hover). Height 48px, 44px minimum on phones. Visible `:focus-visible` ring: 2px terracotta, 2px offset, on everything interactive.
- `Painting`: the whole painting at its natural ratio, `srcset` from the manifest, dominant colour as placeholder, optional `mat` (a sand or ink mat with a hairline inset, like a framed work), `priority` for the first screen. Hover inside a link: the image scales to 1.03 inside its frame over 500ms.
- `WorkTile`: a linked `Painting` with the title (serif, 20px) and one line of facts (series, year) under it. This is a label, as in a gallery, and is wanted.
- `Gallery`: a masonry of `WorkTile`s that keeps each painting's ratio: 3 columns from 1024px, 2 columns below, with the items balanced (the old `GalleryGrid` balanced-masonry logic is in git history: `git show HEAD:src/components/works/GalleryGrid.tsx`).
- Motifs: `Conch`, `Feather`, `WaveRule` line-art in khaki (in git history: `git show HEAD:src/components/motifs.tsx`). Use sparingly: the conch once in the home hero or statement, the wave rule as a section divider or under a page title, the feather in the footer. Never more than one motif in view.
- `Reveal`: scroll reveal wrapper (below).
- `Nav`: logo left or centre (terracotta ring mark + "akshada" in serif), links Paintings, Series, Journal, About, and the primary button "Commission a painting". Sticky, cream at 92% with a hairline once scrolled. Phone: a menu button opening a full-height sheet with large serif links; focus trapped; closes on Escape, on navigation and on the close button; `aria-expanded` kept right.
- `Footer`: on `ink`. Left: a closing line in serif ("Have a painting made for your home"), one line, the primary button. Right or below: Studio (Pune, India; by appointment), links, Email the studio, Message on WhatsApp, socials only when set in `site.ts`. A feather motif. Copyright line. One screen at most, no empty space, the same on every page.

## Motion (GSAP)

Use `gsap` with `@gsap/react` (`useGSAP`) and `ScrollTrigger`. Everything is progressive: with JavaScript off or `prefers-reduced-motion: reduce`, all content is visible and still. Never hide content in CSS and wait for a script to show it; set start states from the script.

- Home hero, once on load: heading lines rise 24px and fade in with an 80ms stagger; the painting fades in and settles from scale 1.04; 900ms, `power3.out`.
- `Reveal`: sections and tiles fade up 20px once when 15% in view; tiles stagger 70ms.
- The statement band (the one attention moment): the quote sits in large serif on `ink`; its words go from 25% to 100% opacity as the band scrolls through (scrubbed), with "the unseen" turning terracotta.
- Hover: painting zoom 1.03, button press 0.98, underline draw. Nothing else moves. No parallax, no pinning, no carousels.
- Animate only `transform` and `opacity`.

## Pages

**Home**
1. Hero: two columns from 1024px. Left: h1 "Devotional paintings, made slowly in Pune", a lead of one or two plain sentences (ten originals in acrylic, six series, commissions for a home or shrine), the buttons "Commission a painting" and "See the paintings". Right: `adiyogi-dissolving` whole, on a mat, with its title and year as a small label under it. On phones the painting comes after the buttons and is still whole.
2. Selected works: h2 "Selected works", link "All ten paintings", a `Gallery` of six.
3. Statement band on `ink`: "The artist does not paint what is seen. She sits long enough that the unseen begins to paint itself." with the conch.
4. The series: h2 "Six series", six rows or cards, each with its cover painting as a focused thumbnail, name, one line, count; links to `/series/#<slug>`.
5. Commissions: h2 "How a commission works", three steps side by side (stacked on phones), in words: "You write", "A first sketch", "The painting". Then the form beside the studio facts: name, phone or email, subject, size, message, "Send on WhatsApp". Keep the existing behaviour in `src/components/home/CommissionForm.tsx`: name and message required, inline errors, opens `whatsappUrl(...)`, the status line says WhatsApp opened and never says "sent".
6. From the journal: the three notes as a simple list (title, date, one line). No invented content.
7. Footer.

**Paintings (`/works/`)**: page title "Paintings" with the wave rule and one line. Filter chips in one row under the title (All plus six series; horizontal scroll on phones; `aria-pressed`; keyboard reachable; a polite live region with the count). A `Gallery` of all ten.

**A painting (`/works/[slug]/`)**: from 1024px, the painting whole and large on the left (up to about 60% width, max-height about 86vh, on a mat), the facts on the right and sticky: title (h1), series, year, medium, the description, "Enquire on WhatsApp" (opens `whatsappUrl` with the title), a quiet link back to the series. Below: "More from this series" (or, if it is alone in its series, "More paintings") as three tiles, and previous / next links by title.

**Series (`/series/`)**: page title "Series" and a line. Six blocks, each `id=<slug>`: the series name (h2), its text from `series.ts`, its paintings as tiles. Alternate cream and sand.

**Journal (`/journal/`)**: page title "Journal" and a line. The notes as rows: date, title (serif), the first line. No pictures unless the note itself has a cover in the content.

**A note (`/journal/[slug]/`)**: one centred column, 65ch: date and tag, title, the text, then "More notes" as two rows. No commission buttons in the header. A painting appears only if the note is about that painting.

**About (`/about/`)**: title "About Akshada". Her text from the existing content in two or three short sections (the painter; how the paintings are made; the studio in Pune, by appointment), with one or two paintings shown whole beside the text, and a closing link to commissions.

**Commission (`/commission/`)**: title "Commission a painting", the three steps, the form, the studio facts.

**Not found**: one short screen: "This page is not here", links to home and to the paintings.

Every page: one `h1`, headings in order, a real `<title>` and description (keep `src/lib/meta.ts`), `og:image` (`/share.jpg`), the favicon, a skip link, `lang="en"`.

## Done means

- `npm run build` passes (static export, typecheck clean).
- `node .taste-skill/audit/audit.mjs` (screenshots at 1440x900, 1366x768, 820x1180, 390x844 of every page, into `.taste-skill/audit/`): no horizontal overflow, no broken images, no console errors, and the screenshots, looked at one by one, show no overlap, no empty screens, no cropped paintings.
- The functional checks pass: filter, enquire link, form validation and WhatsApp URL, phone menu, every internal link 200.

## Direction change from the client (overrides anything above that conflicts)

The site is a gallery that sells Akshada's paintings. It is not a pitch for a service.

1. **Never use the word "commission"** (or "commissions", "commissioned") anywhere a visitor can see: copy, buttons, nav, headings, titles, meta descriptions, alt text, the WhatsApp message. In India the word reads as a cut or a bribe. Say "custom painting": "Request a custom painting", "A painting made for your home". The route moves from `/commission/` to `/custom-painting/` (update `nav` in `src/lib/site.ts`, links, meta, and delete the old route). Component and file names should change too (`CustomPaintingForm`).
2. **Buying an existing painting is the main action.** The primary button in the nav and the home hero is "View the paintings" (to `/works/`). On a painting's page the primary button is "Enquire to buy on WhatsApp" (prefilled with the title). Each painting page lists: "Original, one of a kind", medium, year, and "Price on request" (no prices or sizes are invented; if `artworks.ts` has no size, show none). Add one short "How to buy" block (on the painting page and on `/works/`): enquire on WhatsApp, Akshada replies with price and details, the painting is yours. No shipping or timing promises.
3. **Art first on home.** Order: (1) hero: the painting large and whole, short h1, one line, buttons "View the paintings" and a quiet "About the artist"; (2) the gallery, large, directly after; (3) the statement band; (4) the six series; (5) about the artist, short, with a link; (6) one compact "A painting made for your home" section: two sentences and one button to `/custom-painting/` (the form lives on that page only, not on home); (7) journal list; (8) footer. The footer's closing line is about the paintings ("Live with a painting"), with "View the paintings" as its button and a quiet link "Request a custom painting".
4. **The Isha-inspired ashram feel comes forward:** conch, feather and wave line-art in khaki, serif headings (khaki-brown is allowed for large display headings if contrast is 4.5:1 or more; otherwise ink), cream and sand grounds, the deep brown footer, devotional framing in the words (Adiyogi, Linga Bhairavi, a home shrine, a place to sit). It is "inspired by": no Isha Foundation name, logo, trademarks or wording that implies an affiliation.

## The shop (branch `shop`)

The site is a shop and nothing else: home (tagline, Digital Art, Paintings, frames and prices, how to order), one page per product, and the cart. No about, journal, series or custom painting pages; anything above that describes them belongs to the earlier site on `main`. The colours, type and spacing above still hold.

- Data: `src/content/shop.ts` (products, frames, sizes, prices) and `src/lib/site.ts` (name, tagline, WhatsApp number).
- Cart: `src/lib/cart.ts`, kept in localStorage; it stores choices, never prices, and writes the WhatsApp message.
- Components in `src/components/shop/`: `ProductPicture` (one of the two pictures, srcset from the manifest), `ProductTile`, `ProductGallery`, `BuyPanel`, `QtyStepper`, `CartView`.
- Shared: `Container`, `Section`, `Button` / `ButtonLink`, `Reveal`, `Nav`, `Footer`, `Logo`. Internal links use plain paths, never `asset()`.
