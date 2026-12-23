import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { TOOLS } from "@/site/pages";

/* A small picture of each tool's answer */
const ART: Record<string, ReactNode> = {
  "dpdp-readiness-check": (
    <svg viewBox="0 0 160 90" aria-hidden="true" className="h-24 w-full">
      <path d="M30 80 A50 50 0 0 1 130 80" fill="none" stroke="hsl(var(--ink) / 0.15)" strokeWidth="14" />
      <path d="M30 80 A50 50 0 0 1 112 41.500" fill="none" stroke="hsl(var(--sage))" strokeWidth="14" />
      <text x="80" y="78" textAnchor="middle" fontSize="26" fill="hsl(var(--ink))">72</text>
    </svg>
  ),
  "privacy-notice-generator": (
    <svg viewBox="0 0 160 90" aria-hidden="true" className="h-24 w-full">
      <path d="M46 4 H100 L116 20 V90 H46Z" fill="hsl(var(--surface))" stroke="hsl(var(--ink))" strokeWidth="1.5" />
      <path d="M100 4 V20 H116" fill="none" stroke="hsl(var(--ink))" strokeWidth="1.5" />
      <rect x="56" y="30" width="36" height="7" fill="hsl(var(--signal))" />
      {[47, 57, 67, 77].map((y, i) => <path key={y} d={`M56 ${y} H${[106, 98, 104, 84][i]}`} stroke="hsl(var(--ink) / 0.45)" strokeWidth="1.5" />)}
    </svg>
  ),
  "missed-call-calculator": (
    <svg viewBox="0 0 160 90" aria-hidden="true" className="h-24 w-full">
      {[18, 26, 34, 45, 56, 68, 80].map((h, i) => <rect key={h} x={18 + i * 18} y={88 - h} width="12" height={h} fill={i === 6 ? "hsl(var(--signal))" : "hsl(var(--sage))"} />)}
    </svg>
  ),
  "bid-no-bid": (
    <svg viewBox="0 0 160 90" aria-hidden="true" className="h-24 w-full">
      <path d="M80 14 V84 M52 84 H108" stroke="hsl(var(--ink))" strokeWidth="2" />
      <g transform="rotate(-9 80 18)">
        <path d="M30 18 H130" stroke="hsl(var(--ink))" strokeWidth="2" />
        <path d="M30 18 L16 50 H44Z M130 18 L116 50 H144Z" fill="none" stroke="hsl(var(--ink))" strokeWidth="1.5" />
        <path d="M16 50 a14 9 0 0 0 28 0Z" fill="hsl(var(--signal))" />
        <path d="M116 50 a14 9 0 0 0 28 0Z" fill="hsl(var(--sage))" />
      </g>
    </svg>
  ),
  "guard-calculator": (
    <svg viewBox="0 0 160 90" aria-hidden="true" className="h-24 w-full">
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} fill={i === 4 ? "hsl(var(--signal))" : "hsl(var(--sage))"}>
          <circle cx={24 + i * 28} cy="34" r="9" />
          <path d={`M${11 + i * 28} 84 V64 a13 13 0 0 1 26 0 V84Z`} />
        </g>
      ))}
    </svg>
  ),
};

export const ToolTiles = () => (
  <ul className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 lg:grid-cols-5">
    {TOOLS.map((t) => (
      <li key={t.slug} className="last:odd:col-span-2 md:last:odd:col-span-1">
        <Link to={`/tools/${t.slug}/`} className="group block">
          <span className="flex items-end justify-center border-b-2 border-ink px-3 pt-5 transition-colors group-hover:bg-tint">{ART[t.slug]}</span>
          <span className="mt-4 block font-medium leading-snug text-ink group-hover:underline group-hover:underline-offset-4">{t.name}</span>
          <span className="mt-1 block text-[15px] leading-snug text-graphite">{t.line}</span>
        </Link>
      </li>
    ))}
  </ul>
);
