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

**WhatsApp number:** set `whatsapp` in `src/lib/site.ts`, digits only with the country code (for India `91` and the 10-digit number). While it is empty, WhatsApp opens with the order written out and the customer has to choose who to send it to.

### Add a product

1. Put its two photos in `images/` (this folder is not committed).
2. Add `"<slug>-framed"` and `"<slug>-plain"` to `scripts/art-sources.json`.
3. Run `npm run images`.
4. Add the product, with the same slug, to `src/content/shop.ts`.

## Publish

| Command | Result |
| --- | --- |
| `npm run deploy:draft` | publishes to https://yogik2001.github.io/akshada/shop/ and leaves the live site alone |
| `npm run deploy` | replaces the live site at https://yogik2001.github.io/akshada/ (and removes the draft) |
