"use client";

import { MAX_QTY } from "@/lib/cart";

const btn = "inline-flex h-full w-12 items-center justify-center transition-colors hover:bg-ink hover:text-plaster disabled:bg-transparent disabled:text-ink/35";

const Sign = ({ d }: { d: string }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" focusable="false">
    <path d={d} />
  </svg>
);

export function QtyStepper({ qty, onChange, label, className = "h-12" }: { qty: number; onChange: (n: number) => void; label: string; className?: string }) {
  return (
    <div role="group" aria-label={label} className={`inline-flex items-stretch overflow-clip rounded-[3px] border border-bark ${className}`}>
      <button type="button" className={btn} aria-label="One less" disabled={qty <= 1} onClick={() => onChange(qty - 1)}>
        <Sign d="M2 8h12" />
      </button>
      <span className="inline-flex min-w-9 items-center justify-center font-semibold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button type="button" className={btn} aria-label="One more" disabled={qty >= MAX_QTY} onClick={() => onChange(qty + 1)}>
        <Sign d="M2 8h12M8 2v12" />
      </button>
    </div>
  );
}
