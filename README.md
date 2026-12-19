# Akshada Arts

A small shop for framed devotional digital art and paintings. Customers choose a product, a frame and a size, add it to the cart, and send the cart to the artist on WhatsApp. Built with Next.js (static export) and Tailwind CSS, hosted on GitHub Pages.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static files in out/
```

## Change the shop

| What | File |
| --- | --- |
| Product names, frames, sizes, prices | `src/content/shop.ts` |
| WhatsApp number, tagline | `src/lib/site.ts` |

**WhatsApp number:** set `whatsapp` in `src/lib/site.ts`, digits only with the country code (for India `91` and the 10-digit number).

### Add a product

1. Put its two photos in `images/` (this folder is not committed).
2. Add `"<slug>-framed"` and `"<slug>-plain"` to `scripts/art-sources.json`.
3. Run `npm run images`.
4. Add the product, with the same slug, to `src/content/shop.ts`.

## Publish

| Command | Result |
| --- | --- |
| `npm run deploy:draft` | publishes this version to https://yogik2001.github.io/akshada/shop-v3/ and leaves the live site and the first draft (`/akshada/shop/`) alone |
| `npm run deploy` | replaces the live site at https://yogik2001.github.io/akshada/ (and removes the draft) |

The stone niche, lamps, shelf and frame are 3D renders made for this site with the real art placed in them. Their source is in `art-scene/`; see `DESIGN.md` for how to change them.
