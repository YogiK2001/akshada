/** Site-wide settings. */
export const site = {
  name: "Akshada Arts",
  tagline: "A Little Touch of Devotion for Your Space.",
  /**
   * TODO: the WhatsApp number that receives the orders. International format, digits only, no + or spaces,
   * for example "919876543210". While it is empty, WhatsApp opens with the order written out and the
   * customer has to pick the contact.
   */
  whatsapp: "",
  year: 2026,
} as const;

export const nav = [
  { href: "/#digital-art", label: "Digital Art" },
  { href: "/#paintings", label: "Paintings" },
  { href: "/#prices", label: "Frames and prices" },
  { href: "/#how-to-order", label: "How to order" },
] as const;

/** Prefix a public asset path with the deploy base path (GitHub Pages project site). */
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Build a WhatsApp click-to-chat URL with a prefilled message. */
export function whatsappUrl(message: string): string {
  const text = encodeURIComponent(message);
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${text}` : `https://wa.me/?text=${text}`;
}
