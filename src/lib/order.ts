import { getFrame, getProduct, getSize, kindLabel, priceOf, rupees, type FrameId, type SizeId } from "@/content/shop";
import { site } from "./site";

/** One choice in an order. Prices are never part of it: they are read from shop.ts each time. */
export type CartLine = { slug: string; frame: FrameId; size: SizeId; qty: number };

export const linePrice = (l: CartLine) => priceOf(l.frame, l.size) * l.qty;
export const cartTotal = (lines: CartLine[]) => lines.reduce((sum, l) => sum + linePrice(l), 0);

/** The order as the artist reads it on WhatsApp. */
export function orderMessage(cart: CartLine[]): string {
  const items = cart.map((l, i) => {
    const p = getProduct(l.slug)!;
    return [
      `${i + 1}. ${p.name} (${kindLabel[p.kind]})`,
      `${getFrame(l.frame)!.name}, ${getSize(l.size)!.label}`,
      `${l.qty} × ${rupees(priceOf(l.frame, l.size))} = ${rupees(linePrice(l))}`,
    ].join("\n");
  });
  return [
    `Namaste ${site.name}, I would like to order:`,
    ...items,
    `Total: ${rupees(cartTotal(cart))}\nShipping: Free all over India`,
    "Name:\nDelivery address:\nPincode:",
  ].join("\n\n");
}
