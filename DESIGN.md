# Akshada Arts: design (version 3, the ashram)

The page is a walk into an ashram at dusk and out into its daylight. It opens at a lamplit stone niche with the art standing in it, moves to plaster walls where the framed art stands on stone shelves, and ends at the foot of the shrine, under the lamps.

Version 2 (the red and turmeric picture wall, branch `shop-v2`) was rejected: it had no ashram feeling. Do not go back to flat red, bright yellow blocks or heavy display type.

## Rules
- **The art leads.** Every picture is shown whole, in its black frame, and is itself the link.
- **One axis.** Headings, shelves and the niche sit on the centre line, as you approach a sanctum. Reading and buying (prices, steps, the buying panel, the cart) are left-aligned.
- **Light means something.** Dark stone and lamplight open and close the page; the shop in between is in daylight.
- **One motif: the kolam,** a single line looped round dots (`src/lib/kolam.mjs` draws it). Under section headings, on the stone in the footer, in the icon. Nowhere else.
- **One moment of motion:** the lamps are lit as the home page opens, then flicker faintly. Nothing fades in on scroll. Reduced motion: lamps simply lit.
- No Isha names, logos or claims. The word "commission" is never used.

## Colour
| Token | Value | Use |
|---|---|---|
| stone | `#1b110b` | header, hero, footer |
| earth | `#2c1b11` | prices |
| plaster | `#f4ebd9` | day wall (with the plaster tile) |
| sand | `#e9dcc0` | second day wall, notices |
| paper | `#fdf8ed` | buying panel, cart total |
| ink / bark | `#2e2018` / `#66503e` | text / secondary text |
| kumkum | `#96290f` | headings, buttons, the chosen option |
| brass | `#b1925c` | lines, kolam |
| lamp | `#f6c478` | headings on dark only |

## Type
Tiro Devanagari Sanskrit (drawn for setting Sanskrit scripture) for names, headings and prices. Mukta (Ek Type, Mumbai) for everything else. Sentence case, no capitals for labels, nothing under 15px.

## The rendered surfaces
`art-scene/` holds the Blender scenes; `node art-scene/render.mjs [names]` renders them to `public/scene/` (needs Blender 5.2 and an NVIDIA card; add `--draft` for a quick look).
- `shrine-wide`, `shrine-tall`: the niche, for wide screens and phones, each with an `unlit` twin for the opening (`wide-flames` and `tall-flames` copy the burning flames into it, so light spreads out from them).
- `ledge`: the lamps and painted kolam in the footer. `shelf`, `frame`, `plaster`: the shop walls. The frame is cut into nine as a CSS border image, so it fits any picture.
- To put another picture in the niche, change `art` in `render.mjs`, render the four shrine files, and change the link and alt text in `src/components/Shrine.tsx`.

## Shelves
`src/components/shop/Shelf.tsx`. Pictures stand on one line whatever their height; names start on one line under the shelf. Every frame on a shelf has the same thickness. Digital art: one to a shelf on phones, two from 640px. Paintings: Devi 1 alone then pairs, and all five on one shelf from 1024px, tallest in the middle.
