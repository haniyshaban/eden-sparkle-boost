import { useEffect, useRef, useState } from "react";
import { useSeenOnce } from "@/lib/useInView";

/** An example phone call, line by line, ending in the summary the owner receives. */

type Line = { who: "caller" | "ai"; text: string };
type Call = { trade: string; time: string; lines: Line[]; summary: [string, string][] };

const CALLS: Call[] = [
  {
    trade: "Dentist",
    time: "9:42 pm",
    lines: [
      { who: "ai", text: "Hello, Birch Lane Dental. This is the virtual assistant. How can I help?" },
      { who: "caller", text: "Hi, I've chipped a tooth. Have you got anything this week?" },
      { who: "ai", text: "Sorry to hear that. I can offer Thursday at 10:30 or Friday at 2:15." },
      { who: "caller", text: "Thursday please. It's Priya Nair." },
    ],
    summary: [["Caller", "Priya Nair"], ["Wants", "Chipped tooth, first visit"], ["Booked", "Thursday 10:30"]],
  },
  {
    trade: "Plumber",
    time: "6:10 am",
    lines: [
      { who: "ai", text: "Hello, Ridge Plumbing. This is the virtual assistant. How can I help?" },
      { who: "caller", text: "There's water coming through my kitchen ceiling." },
      { who: "ai", text: "That sounds urgent. Turn off your stopcock if you can. I'm putting you through to the engineer on call." },
      { who: "caller", text: "Great, thank you." },
    ],
    summary: [["Caller", "Number saved"], ["Wants", "Leak through ceiling, urgent"], ["Action", "Transferred to on-call engineer"]],
  },
  {
    trade: "Letting agent",
    time: "7:35 pm",
    lines: [
      { who: "ai", text: "Hello, Holt Lettings. This is the virtual assistant. How can I help?" },
      { who: "caller", text: "Is the two-bed on Mill Road still available?" },
      { who: "ai", text: "It is. Rent is £1,150 a month. Would you like to view it on Saturday at 11?" },
      { who: "caller", text: "Yes, that works. My name's Tom Reid." },
    ],
    summary: [["Caller", "Tom Reid"], ["Wants", "Two-bed, Mill Road"], ["Booked", "Viewing Saturday 11:00"]],
  },
];

const Wave = ({ live }: { live: boolean }) => (
  <svg viewBox="0 0 120 28" className="h-7 w-28" aria-hidden="true">
    {[8, 14, 22, 12, 26, 18, 10, 24, 16, 20, 9, 13, 23, 11, 17].map((h, i) => (
      <rect key={i} x={i * 8 + 1} y={14 - (live ? h : 3) / 2} width="3" height={live ? h : 3} rx="1.5" fill="currentColor" style={{ transition: `all 0.4s ${i * 25}ms` }} />
    ))}
  </svg>
);

export const CallDemo = ({ choose = false }: { choose?: boolean }) => {
  const [pick, setPick] = useState(0);
  const call = CALLS[pick];
  const end = call.lines.length + 1;
  const [shown, setShown] = useState(end);
  const timer = useRef(0);

  const play = () => {
    window.clearInterval(timer.current);
    setShown(0);
    let n = 0;
    timer.current = window.setInterval(() => {
      setShown(++n);
      if (n >= end) window.clearInterval(timer.current);
    }, 950);
  };
  useEffect(() => () => window.clearInterval(timer.current), []);
  const ref = useSeenOnce<HTMLDivElement>(play);

  return (
    <div ref={ref} className="text-[15px] leading-snug text-ink">
      {choose && (
        <div role="group" aria-label="Choose an example business" className="mb-5 flex flex-wrap gap-2">
          {CALLS.map((c, i) => (
            <button
              key={c.trade}
              type="button"
              aria-pressed={i === pick}
              onClick={() => {
                setPick(i);
                play();
              }}
              className={`min-h-10 rounded-full border px-4 text-sm transition-colors ${i === pick ? "border-ink bg-ink text-paper" : "border-ink/25 hover:border-ink"}`}
            >
              {c.trade}
            </button>
          ))}
        </div>
      )}
      <div className="flex items-center justify-between border-b border-ink/15 pb-3 text-graphite">
        <span>Example call, {call.time}</span>
        <span className="text-sage">
          <Wave live={shown < end} />
        </span>
      </div>
      <ul className="mt-4 space-y-2">
        {call.lines.map((l, i) => (
          <li
            key={l.text}
            className={`max-w-[88%] px-4 py-2.5 transition-all duration-300 ${shown > i ? "opacity-100" : "translate-y-1 opacity-0"} ${
              l.who === "ai" ? "rounded-2xl rounded-bl-[3px] bg-surface" : "ml-auto rounded-2xl rounded-br-[3px] bg-ink/10"
            }`}
          >
            <span className="sr-only">{l.who === "ai" ? "Assistant: " : "Caller: "}</span>
            {l.text}
          </li>
        ))}
      </ul>
      <div className={`mt-4 rounded-lg bg-signal px-4 py-3 text-signal-ink transition-opacity duration-500 ${shown >= end ? "opacity-100" : "opacity-0"}`}>
        <p className="font-medium">Your summary</p>
        <dl className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5">
          {call.summary.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="opacity-75">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      {choose && (
        <button type="button" onClick={play} className="text-link mt-4 py-1 text-sm">
          Play it again
        </button>
      )}
    </div>
  );
};
