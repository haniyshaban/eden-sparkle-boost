import type { ReactNode } from "react";

export const Faq = ({ items }: { items: { q: string; a: ReactNode }[] }) => (
  <div className="border-b border-ink/20">
    {items.map((f) => (
      <details key={f.q} className="group border-t border-ink/20">
        <summary className="flex items-center justify-between gap-6 py-5 text-lg font-medium leading-snug">
          {f.q}
          <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
            <path d="M10 2 V18 M2 10 H18" stroke="hsl(var(--sage))" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </summary>
        <div className="-mt-1 max-w-2xl pb-6 leading-relaxed text-graphite">{f.a}</div>
      </details>
    ))}
  </div>
);
