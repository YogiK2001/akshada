# Akshada Arts: the picture wall (version 2)

A small shop for framed devotional digital art and paintings. People come to choose a picture, a frame and a size, and to send the order on WhatsApp. The earlier look (cream ground, book serif, terracotta, rounded cards) is on branch `shop`.

## Idea

The framed gods on the wall of an Indian home. The page is that wall: every picture hangs whole, large, in its black frame, and is itself the link to buy it. There is no separate hero and no product cards.

## Colour

| Token | Hex | Where |
| --- | --- | --- |
| `oxide` | #86281b | red-oxide floors and temple walls: header, the digital art wall, footer, main buttons, headings on light |
| `lime` | #f3f5f0 | lime wash: the paintings wall, forms, cart. A cool white, never cream |
| `lime-shade` | #e2e7de | the wall behind one painting, quiet hover |
| `turmeric` | #f2b52b | the headline, prices, and whatever is chosen (a frame, a size, the cart count) |
| `soot` | #2a1410 | text and rules |
| `ash` | #6b4f47 | secondary text on lime only |

The digital art is mostly black, so it hangs on oxide. The paintings are mostly red and orange, so they hang on lime.

## Type

- Rozha One (Indian Type Foundry): the name, headings, picture names, big prices. Never for running text.
- Anek Latin (Ek Type, Mumbai): everything else, 16px or larger.
- On wide screens the tagline is one line that runs the full measure, like the line painted over a door. On phones it takes three.

## Parts

- `Framed`: the plain art in a drawn black frame (`frame` in `globals.css`). Needs a parent with `hang`, which sizes the moulding. `frame-small` for thumbnails.
- `WallPiece`: a `Framed` picture, its name and lowest price, all one link.
- `ProductStage` and `BuyPanel`: the picture on its wall beside the choices. Classic Glass shows light on the glass, Premium (matte) does not. The three sizes are drawn to scale from `inches` in `src/content/shop.ts`.
- `kaavi`: the red and white temple-wall stripe, edged in turmeric. Only under the first wall and over the footer.

## Rules

- A picture is shown whole, never cropped or tinted. The artist's photos of the framed work (the same table each time) appear once on the home page, beside the prices, and once on each product page.
- Square corners everywhere. The one exception is the WhatsApp message, which looks like WhatsApp.
- No small label above a heading, no cards, no decorative icons, no gradients as decoration.
- One moment of motion: when the page opens, a lamp is lit and the pictures come up out of the dark. Nothing fades in on scroll. Everything is still under `prefers-reduced-motion`.
- Never use the word "commission" on the site. Never invent prices, reviews, delivery times or claims, and never imply a link to the Isha Foundation.
