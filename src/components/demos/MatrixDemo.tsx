import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSeenOnce } from "@/lib/useInView";

/** A paragraph from an RFP next to its compliance matrix. Pick a row to see where it came from. */

const PARTS: (string | { n: number; text: string })[] = [
  "The Contractor ",
  { n: 0, text: "shall provide a dedicated project manager" },
  ". Proposals ",
  { n: 1, text: "shall not exceed 25 pages" },
  " and ",
  { n: 2, text: "must include three references" },
  " from the past five years. The Contractor ",
  { n: 3, text: "shall respond to outages within one hour" },
  ".",
];

const ROWS = [
  { need: "Dedicated project manager", where: "Section 3.1" },
  { need: "25 pages or fewer", where: "Whole volume" },
  { need: "Three references, 5 years", where: "Attachment C" },
  { need: "One-hour outage response", where: "Section 4.2" },
];

export const MatrixDemo = ({ stack = false }: { stack?: boolean }) => {
  const [active, setActive] = useState<number | null>(null);
  const [done, setDone] = useState(ROWS.length);
  const timer = useRef(0);
  const ref = useSeenOnce<HTMLDivElement>(() => {
    setDone(0);
    let n = 0;
    timer.current = window.setInterval(() => {
      setActive(n < ROWS.length ? n : null);
      setDone(n);
      if (n++ >= ROWS.length) window.clearInterval(timer.current);
    }, 800);
  });
  useEffect(() => () => window.clearInterval(timer.current), []);

  const choose = (n: number) => {
    window.clearInterval(timer.current);
    setDone(ROWS.length);
    setActive(n);
  };

  return (
    <div ref={ref} className={`grid gap-x-7 gap-y-6 text-base leading-snug text-ink ${stack ? "" : "sm:grid-cols-2"}`}>
      <div className="rounded-[4px] bg-surface p-6 leading-[1.75]">
        <p className="mb-2 text-graphite">From the solicitation</p>
        <p>
          {PARTS.map((p, i) =>
            typeof p === "string" ? (
              p
            ) : (
              <mark key={i} className={`rounded-[2px] text-ink transition-colors duration-300 ${active === p.n ? "bg-signal" : "bg-signal/25"}`}>
                {p.text}
              </mark>
            ),
          )}
        </p>
      </div>
      <div>
        <p className="mb-2 text-graphite">Compliance matrix</p>
        <ul className="!list-none !p-0">
          {ROWS.map((r, i) => (
            <li key={r.need} className="!m-0 border-t border-ink/20">
              <button
                type="button"
                onClick={() => choose(i)}
                aria-pressed={active === i}
                className={`flex w-full items-center gap-3 py-3.5 text-left transition-colors ${active === i ? "text-ink" : "text-graphite hover:text-ink"}`}
              >
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${done > i ? "bg-sage text-paper" : "border border-ink/30"}`}>
                  {done > i && <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />}
                </span>
                <span className="flex-1">{r.need}</span>
                <span className="text-sm">{r.where}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
