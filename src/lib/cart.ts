"use client";

import { useSyncExternalStore } from "react";
import { getFrame, getProduct, getSize } from "@/content/shop";
import type { CartLine } from "./order";

/* The cart lives in this browser (localStorage). Prices are never stored: they are read from shop.ts each time. */

const KEY = "akshada-arts-cart";
export const MAX_QTY = 20;
const EMPTY: CartLine[] = [];

export const lineId = (l: Pick<CartLine, "slug" | "frame" | "size">) => `${l.slug}|${l.frame}|${l.size}`;
export const cartCount = (lines: CartLine[]) => lines.reduce((sum, l) => sum + l.qty, 0);

const clampQty = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.round(n)));

/** Drops anything the shop no longer sells, so an old cart can never break the page. */
function parse(raw: string | null): CartLine[] {
  if (!raw) return EMPTY;
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return EMPTY;
    return data
      .filter((l): l is CartLine => !!l && !!getProduct(l.slug) && !!getFrame(l.frame) && !!getSize(l.size) && Number.isFinite(l.qty))
      .map((l) => ({ slug: l.slug, frame: l.frame, size: l.size, qty: clampQty(l.qty) }));
  } catch {
    return EMPTY;
  }
}

let lines: CartLine[] | null = null;
const listeners = new Set<() => void>();

function read(): CartLine[] {
  if (lines === null) {
    try {
      lines = parse(window.localStorage.getItem(KEY));
    } catch {
      lines = EMPTY; // storage blocked: the cart still works until the page is closed
    }
  }
  return lines;
}

function write(next: CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage blocked */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // another tab changed the cart
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    lines = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const noop = () => () => {};

/** ready is false in the server HTML and during hydration, before the stored cart can be read. */
export function useCart() {
  const current = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(noop, () => true, () => false);
  return { lines: current, ready };
}

export function addToCart(line: CartLine) {
  const id = lineId(line);
  const now = read();
  write(
    now.some((l) => lineId(l) === id)
      ? now.map((l) => (lineId(l) === id ? { ...l, qty: clampQty(l.qty + line.qty) } : l))
      : [...now, { ...line, qty: clampQty(line.qty) }],
  );
}

export const setQty = (id: string, qty: number) => write(read().map((l) => (lineId(l) === id ? { ...l, qty: clampQty(qty) } : l)));
export const removeLine = (id: string) => write(read().filter((l) => lineId(l) !== id));
export const clearCart = () => write(EMPTY);
