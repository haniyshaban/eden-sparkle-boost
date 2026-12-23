import { useEffect, useRef, useState } from "react";

/** An example phone call, ending in the summary the owner receives. It replays only when asked. */

type Line = { who: "caller" | "ai"; text: string };
type Call = { trade: string; time: string; plan: "Starter" | "Pro"; lines: Line[]; summary: [string, string][] };

const CALLS: Call[] = [
  {
    trade: "Plumber",
    time: "6:10 am",
    plan: "Starter",
    lines: [
      { who: "ai", text: "Hello, Ridge Plumbing. This is the virtual assistant. How can I help?" },
      { who: "caller", text: "There's water coming through my kitchen ceiling." },
      { who: "ai", text: "That sounds urgent. Turn off your stopcock if you can. What's your name and postcode?" },
      { who: "caller", text: "Sam Reid, S7 1AB." },
    ],
    summary: [["Caller", "Sam Reid, S7 1AB"], ["Wants", "Leak through ceiling, urgent"], ["Next", "Ring back now"]],
  },
  {
    trade: "Garage",
    time: "7:25 pm",
    plan: "Pro",
    lines: [
      { who: "ai", text: "Hello, Holt Motors. This is the virtual assistant. How can I help?" },
      { who: "caller", text: "I need an MOT before the 20th." },
      { who: "ai", text: "I can offer Thursday at 8:30 or Friday at 2:15." },
      { who: "caller", text: "Thursday please. It's a blue Fiesta." },
    ],
    summary: [["Caller", "Number saved"], ["Wants", "MOT, blue Fiesta"], ["Booked", "Thursday 8:30"]],
  },
  {
    trade: "Letting agent",
    time: "7:35 pm",
    plan: "Pro",
    lines: [
      { who: "ai", text: "Hello, Mill Lettings. This is the virtual assistant. How can I help?" },
      { who: "caller", text: "Is the two-bed on Mill Road still available?" },
      { who: "ai", text: "It is. Rent is £1,150 a month. Would you like to view it on Saturday at 11?" },
      { who: "caller", text: "Yes, that works. My name's Tom." },
    ],
    summary: [["Caller", "Tom"], ["Wants", "Two-bed, Mill Road"], ["Booked", "Viewing Saturday 11:00"]],
  },
];

export const CallDemo = () => {
  const [pick, setPick] = useState(0);
  const call = CALLS[pick];
  const end = call.lines.length + 1;
  const [shown, setShown] = useState(end);
  const timer = useRef(0);
  useEffect(() => () => window.clearInterval(timer.current), []);

  const play = () => {
    window.clearInterval(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(end);
    setShown(1);
    let n = 1;
    timer.current = window.setInterval(() => {
      setShown(++n);
      if (n >= end) window.clearInterval(timer.current);
    }, 1000);
  };

  return (
    <div className="text-[15px] leading-snug text-ink">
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
      <p className="flex justify-between gap-4 border-b border-ink/15 pb-3">
        <span>Example call, {call.time}</span>
        <span>{call.plan} plan</span>
      </p>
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
        <p className="font-medium">The text you get</p>
        <dl className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5">
          {call.summary.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="opacity-75">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <button type="button" onClick={play} className="text-link mt-4 py-1 text-sm">
        Play it line by line
      </button>
    </div>
  );
};
