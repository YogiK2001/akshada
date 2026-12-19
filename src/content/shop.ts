/**
 * The shop's data: products, frames, sizes and prices. Change a price or a name here and the whole site follows.
 * Pictures: each product has two, "<slug>-framed" and "<slug>-plain", made by `npm run images`
 * (scripts/art-sources.json says which photo each one comes from).
 */
import manifest from "./art-manifest.json";

export type Kind = "digital-art" | "painting";

export type Product = {
  slug: string;
  name: string;
  kind: Kind;
  /** what the picture shows, for the image descriptions read by screen readers */
  shows: string;
};

export const kindLabel: Record<Kind, string> = { "digital-art": "Digital Art", painting: "Painting" };

export const products: Product[] = [
  { slug: "grace-lotus", name: "Grace 1", kind: "digital-art", shows: "a devotee bowing at the Guru’s feet among blue lotuses" },
  {
    slug: "grace-light",
    name: "Grace 2",
    kind: "digital-art",
    shows: "the Guru’s foot in golden light with white flowers, and the words: May I lose everything that I call mine, but never the grace of bowing at your feet",
  },
  {
    slug: "longing",
    name: "Longing",
    kind: "digital-art",
    shows: "a seated Guru outlined in golden light, and the words: If you are here, what more do I ask for?",
  },
  { slug: "devotion", name: "Devotion", kind: "digital-art", shows: "a devotee with folded hands before Shiva, with the crescent moon and golden lotuses" },
  { slug: "devi-lotus", name: "Devi 1", kind: "painting", shows: "Devi on a blue lotus under a full moon" },
  { slug: "devi-radiance", name: "Devi 2", kind: "painting", shows: "Devi in red, with golden light spreading into a blue sky" },
  { slug: "kalbhairava", name: "Kalbhairava", kind: "painting", shows: "Kalbhairava as a dark rounded form with a crescent and a red tilak, garlanded in white flowers, red flames rising behind" },
  { slug: "naga", name: "Naga", kind: "painting", shows: "a black cobra with its hood raised on a red ground" },
  { slug: "hanuman", name: "Hanuman", kind: "painting", shows: "Hanuman seated in meditation on an orange ground" },
];

/** inches: short side, long side. Used to draw the sizes to scale. */
export const sizes = [
  { id: "6x8", label: "6 × 8 in", inches: [6, 8] },
  { id: "10x12", label: "10 × 12 in", inches: [10, 12] },
  { id: "a3", label: "A3", inches: [11.7, 16.5] },
] as const;
export type SizeId = (typeof sizes)[number]["id"];

/** Prices in rupees, the same for every product. */
export const frames = [
  { id: "classic", name: "Classic Glass Frame", detail: "Glossy finish", prices: { "6x8": 499, "10x12": 699, a3: 799 } },
  { id: "premium", name: "Premium Frame", detail: "Waterproof and dustproof, matte finish", prices: { "6x8": 799, "10x12": 999, a3: 1100 } },
] as const;
export type FrameId = (typeof frames)[number]["id"];

export const shipping = "Free shipping all over India";

export const lowestPrice = Math.min(...frames.flatMap((f) => Object.values(f.prices)));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getFrame = (id: string) => frames.find((f) => f.id === id);
export const getSize = (id: string) => sizes.find((s) => s.id === id);
export const priceOf = (frame: FrameId, size: SizeId): number => frames.find((f) => f.id === frame)!.prices[size];

/** 1100 -> "₹1,100" */
export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export type View = "framed" | "plain";
type ManifestEntry = { width: number; height: number; sizes: number[]; dominant: string };
export const pictureOf = (slug: string, view: View) => (manifest as Record<string, ManifestEntry>)[`${slug}-${view}`];
