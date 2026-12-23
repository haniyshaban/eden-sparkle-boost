import type { ReactNode } from "react";

/** A sheet of paper */
export const Sheet = ({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) => (
  <article className={`rounded-[3px] bg-[#fff] p-6 text-[15px] leading-snug text-[#14201A] shadow-[0_24px_60px_-30px_hsl(var(--deep)/0.55)] sm:p-10 ${className}`}>
    <h2 className="text-2xl font-medium tracking-tight">{title}</h2>
    <div className="mt-4 space-y-3 [&_td]:border-b [&_td]:border-black/10 [&_td]:py-2 [&_td]:pr-4 [&_td]:align-top [&_th]:border-b [&_th]:border-black [&_th]:py-2 [&_th]:pr-4 [&_th]:text-left [&_th]:align-bottom [&_th]:font-medium">{children}</div>
  </article>
);

/** A table that turns into labelled cards on a phone, so nothing is cut off */
export const DocTable = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <table className="w-full max-sm:block">
    <thead className="max-sm:sr-only">
      <tr>
        {head.map((h) => (
          <th key={h}>{h}</th>
        ))}
      </tr>
    </thead>
    <tbody className="max-sm:block">
      {rows.map((r, i) => (
        <tr key={i} className="max-sm:block max-sm:border-b max-sm:border-black/15 max-sm:py-2.5">
          {r.map((cell, k) => (
            <td key={k} className="max-sm:grid max-sm:grid-cols-[6.5rem_1fr] max-sm:!border-0 max-sm:!py-0.5 max-sm:!pr-0">
              <span className="text-black/65 sm:hidden">{head[k]}</span>
              <span>{cell}</span>
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

const LINES = ["w-11/12", "w-4/5", "w-full", "w-3/5", "w-5/6", "w-2/3"];

/** Six small sheets fanned out: the finished pack at a glance */
export const PackFan = () => (
  <div className="grid grid-cols-3 gap-3 sm:gap-5 md:grid-cols-6" aria-hidden="true">
    {["Data map", "Privacy notice", "Consent form", "Consent record", "Request form", "Breach plan"].map((t, i) => (
      <div key={t} className="aspect-[3/4] rounded-[3px] bg-[#fff] p-3 shadow-[0_16px_34px_-18px_rgba(0,0,0,0.6)] sm:p-4" style={{ transform: `rotate(${[-2.5, 1.5, -1, 2, -1.5, 2.5][i]}deg)` }}>
        <p className="text-[12px] font-medium leading-tight text-[#14201A] sm:text-[13px]">{t}</p>
        <div className="mt-3 space-y-1.5">
          {LINES.map((w, k) => (
            <span key={k} className={`block h-[3px] ${w} ${k === (i + 1) % 5 ? "bg-signal" : "bg-black/20"}`} />
          ))}
        </div>
        {i === 3 && (
          <div className="mt-3 grid grid-cols-3 gap-1">
            {Array.from({ length: 9 }, (_, k) => (
              <span key={k} className={`h-1.5 ${k % 4 === 2 ? "bg-signal" : "bg-black/15"}`} />
            ))}
          </div>
        )}
        {i === 2 && (
          <div className="mt-3 space-y-1.5">
            {[0, 1].map((k) => (
              <span key={k} className="flex items-center gap-1.5">
                <i className="h-2.5 w-2.5 border border-black/60" />
                <i className="h-[3px] w-10 bg-black/20" />
              </span>
            ))}
          </div>
        )}
      </div>
    ))}
  </div>
);
