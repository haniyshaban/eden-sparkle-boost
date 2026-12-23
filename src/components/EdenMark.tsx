import type { CSSProperties } from "react";
import markUrl from "@/assets/eden-mark.webp";
import { STRANDS, markPath } from "@/lib/eden";

/** The logo mark at small sizes. Takes its colour from the text colour. */
export const EdenMark = ({ className = "" }: { className?: string }) => (
  <span
    aria-hidden="true"
    className={`eden-mark ${className}`}
    style={{ "--mark": `url("${markUrl}")` } as CSSProperties}
  />
);

const paths = Array.from({ length: STRANDS }, (_, i) => markPath(i));

/** The logo mark drawn in fine lines, for large sizes. One strand can be picked out in yellow. */
export const EdenLines = ({ className = "", highlight = false }: { className?: string; highlight?: boolean }) => (
  <svg viewBox="-1.02 -0.72 2.04 1.86" className={className} aria-hidden="true" fill="none">
    {paths.map((d, i) => (
      <path
        key={i}
        d={d}
        stroke={highlight && i === 3 ? "hsl(var(--signal))" : "currentColor"}
        strokeWidth={highlight && i === 3 ? 2 : 1.1}
        vectorEffect="non-scaling-stroke"
      />
    ))}
  </svg>
);
