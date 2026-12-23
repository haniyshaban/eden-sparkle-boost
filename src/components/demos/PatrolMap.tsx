import { useEffect, useRef, useState } from "react";
import { useSeenOnce } from "@/lib/useInView";

/** A night patrol on a small site: the guard walks the route and each checkpoint logs itself. */

const ROUTE = "M88 306 L88 96 Q88 74 110 74 L300 74 Q322 74 322 96 L322 170 Q322 192 344 192 L506 192 Q528 192 528 214 L528 306 Q528 328 506 328 L240 328";
const POINTS = [
  { x: 88, y: 306, at: 0, name: "Main gate", time: "22:00" },
  { x: 200, y: 74, at: 0.27, name: "Loading bay", time: "22:06" },
  { x: 430, y: 192, at: 0.55, name: "Server room", time: "22:13" },
  { x: 528, y: 262, at: 0.7, name: "Car park", time: "22:17" },
  { x: 240, y: 328, at: 1, name: "Reception", time: "22:24" },
];

export const PatrolMap = ({ log = true }: { log?: boolean }) => {
  const path = useRef<SVGPathElement>(null);
  const frame = useRef(0);
  const [progress, setProgress] = useState(1);
  const [spot, setSpot] = useState({ x: 240, y: 328 });

  const play = () => {
    cancelAnimationFrame(frame.current);
    const line = path.current;
    if (!line) return;
    const total = line.getTotalLength();
    const begin = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - begin) / 4800);
      const p = line.getPointAtLength(total * t);
      setProgress(t);
      setSpot({ x: p.x, y: p.y });
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const ref = useSeenOnce<HTMLDivElement>(play);

  return (
    <div ref={ref}>
      <svg viewBox="0 0 616 402" className="w-full" role="img" aria-label="Map of a guard's patrol route with five checkpoints">
        <rect x="24" y="22" width="568" height="358" rx="26" fill="none" stroke="hsl(var(--mint))" strokeWidth="1.5" strokeDasharray="3 8" strokeLinecap="round" />
        <g fill="hsl(var(--deep-raised))">
          <rect x="122" y="108" width="166" height="180" rx="6" />
          <rect x="356" y="58" width="196" height="100" rx="6" />
          <rect x="322" y="226" width="172" height="70" rx="6" />
          <rect x="44" y="334" width="150" height="26" rx="6" />
        </g>
        <path d={ROUTE} fill="none" stroke="hsl(var(--mint) / 0.4)" strokeWidth="2" />
        <path ref={path} d={ROUTE} pathLength={1} fill="none" stroke="hsl(var(--signal))" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1 - progress} />
        {POINTS.map((c) => {
          const done = progress >= c.at - 0.005;
          return (
            <g key={c.name}>
              <circle cx={c.x} cy={c.y} r="13" fill={done ? "hsl(var(--signal))" : "hsl(var(--deep))"} stroke={done ? "hsl(var(--signal))" : "hsl(var(--mint))"} strokeWidth="2" />
              {done && <path d={`M${c.x - 5} ${c.y} l4 4.5 l7 -8.5`} fill="none" stroke="hsl(var(--signal-ink))" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}
            </g>
          );
        })}
        {progress < 1 && (
          <g transform={`translate(${spot.x} ${spot.y})`}>
            <circle r="20" fill="hsl(var(--on-deep) / 0.18)" />
            <circle r="9" fill="hsl(var(--on-deep))" />
          </g>
        )}
      </svg>
      {log && (
        <>
          <ol className="mt-4 grid grid-cols-2 gap-x-5 text-[15px] leading-snug sm:grid-cols-5">
            {POINTS.map((c) => (
              <li
                key={c.name}
                className={`flex justify-between gap-3 border-t border-on-deep/25 py-2 transition-opacity duration-300 sm:block ${progress >= c.at - 0.005 ? "opacity-100" : "opacity-30"}`}
              >
                <span className="block">{c.name}</span>
                <span className="block tabular-nums text-on-deep/70">{c.time}</span>
              </li>
            ))}
          </ol>
          <button type="button" onClick={play} className="text-link mt-3 self-start py-1 text-sm text-on-deep/80">
            Walk the route again
          </button>
        </>
      )}
    </div>
  );
};
