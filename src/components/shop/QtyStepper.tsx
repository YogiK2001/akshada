"use client";

import { MAX_QTY } from "@/lib/cart";

const btn = "inline-flex h-12 w-12 items-center justify-center text-[20px] transition-colors hover:text-terracotta-deep disabled:text-ink/30";

export function QtyStepper({ qty, onChange, label }: { qty: number; onChange: (n: number) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center rounded-[var(--radius-btn)] border border-ink/25">
      <button type="button" className={btn} aria-label="One less" disabled={qty <= 1} onClick={() => onChange(qty - 1)}>
        <span aria-hidden="true">−</span>
      </button>
      <span className="min-w-8 text-center font-medium tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button type="button" className={btn} aria-label="One more" disabled={qty >= MAX_QTY} onClick={() => onChange(qty + 1)}>
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
