import { useCallback, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useScrollProgress } from "@/lib/useScrollProgress";
import { Box, Drum, Flat, Ink, iso, line, paint, part, rect, type Point, type Tone } from "@/components/iso/kit";

/*
 * The four services, one full-width panel each. Every picture puts itself together as it scrolls in.
 */

type Draw = (p: number) => void;
const Picture = ({ label, viewBox, draw, children }: { label: string; viewBox: string; draw: Draw; children: ReactNode }) => {
  const box = useRef<HTMLDivElement>(null);
  useScrollProgress(box, "enter", draw);
  return (
    <div ref={box} className="mx-auto w-full max-w-[34rem]">
      <svg viewBox={viewBox} className="block w-full overflow-visible" role="img" aria-label={label}>
        {children}
      </svg>
    </div>
  );
};

/* ───────────── custom software: a screen assembled from solid parts ───────────── */

const PARTS: { at: [number, number]; size: [number, number]; h: number; tone: Tone; art?: ReactNode }[] = [
  { at: [-128, 0], size: [54, 220], h: 26, tone: "deep" },
  { at: [22, -86], size: [226, 34], h: 14, tone: "sage" },
  { at: [-18, -6], size: [146, 102], h: 40, tone: "mint", art: <Ink d="M-54 24l28 -34l24 18l30 -40l32 26" tone="deep" width={7} /> },
  { at: [104, -6], size: [62, 102], h: 62, tone: "signal" },
  { at: [-52, 80], size: [78, 46], h: 22, tone: "white" },
  { at: [46, 80], size: [78, 46], h: 34, tone: "sage" },
  { at: [118, 80], size: [34, 46], h: 16, tone: "ink" },
];
const Software = () => {
  const refs = useRef<(SVGGElement | null)[]>([]);
  const draw = useCallback((p: number) => {
    PARTS.forEach((_, i) => {
      const t = part(p, 0.24 + i * 0.075, 0.5 + i * 0.075);
      refs.current[i]?.setAttribute("transform", `translate(0 ${(-(1 - t) * (130 + i * 10)).toFixed(1)})`);
      refs.current[i]?.setAttribute("opacity", Math.min(1, t * 3).toFixed(2));
    });
  }, []);
  return (
    <Picture label="A screen being built from solid blocks that drop into place" viewBox="-290 -190 580 370" draw={draw}>
      <Box w={320} d={240} z={-16} h={16} tone="white" />
      {PARTS.map((b, i) => (
        <g key={i} ref={(e) => (refs.current[i] = e)}>
          <Box x={b.at[0]} y={b.at[1]} w={b.size[0]} d={b.size[1]} h={b.h} tone={b.tone} />
          {b.art && (
            <Flat x={b.at[0]} y={b.at[1]} z={b.h}>
              {b.art}
            </Flat>
          )}
        </g>
      ))}
    </Picture>
  );
};

/* ───────────── AI: a gate passes over a muddle and leaves it sorted ───────────── */

const S = 7;
const STEP = 40;
const TONES: Tone[] = ["signal", "mint", "sage", "white"];
const CUBES = Array.from({ length: S * S }, (_, n) => {
  const i = Math.floor(n / S);
  const j = n % S;
  const noise = Math.abs(Math.sin(n * 127.1 + 3.7) * 43758.5) % 1;
  const noise2 = Math.abs(Math.sin(n * 311.7 + 1.3) * 24634.6) % 1;
  return { i, j, before: 8 + noise * 78, tone: TONES[Math.floor(noise2 * 4)], after: 10 + (S - 1 - i) * 13, tidy: (i < 2 ? "signal" : i < 4 ? "mint" : "sage") as Tone };
});
/** The three visible faces of a block, as points */
const faces = (x: number, y: number, w: number, h: number): Point[][] => {
  const [a, b, c, d] = [x - w / 2, x + w / 2, y - w / 2, y + w / 2];
  return [
    [iso(a, d, h), iso(b, d, h), iso(b, d), iso(a, d)],
    [iso(b, d, h), iso(b, c, h), iso(b, c), iso(b, d)],
    [iso(a, c, h), iso(b, c, h), iso(b, d, h), iso(a, d, h)],
  ];
};
const SIDE = [1, 2, 0] as const;
const points = (list: Point[]) => list.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
const Sorting = () => {
  const refs = useRef<(SVGGElement | null)[]>([]);
  const gate = useRef<(SVGGElement | null)[]>([]);
  const at = (k: number) => (k - (S - 1) / 2) * STEP;
  const draw = useCallback((p: number) => {
    const g = part(p, 0.26, 0.98) * (S + 1.2) - 0.6; // which row the gate is over
    CUBES.forEach((c, n) => {
      const t = Math.min(1, Math.max(0, (g - c.i) * 1.5 + 0.5));
      const shape = faces(at(c.i), at(c.j), 32, c.before + (c.after - c.before) * t);
      const tone = t < 0.5 ? c.tone : c.tidy;
      Array.from(refs.current[n]?.children ?? []).forEach((f, k) => {
        f.setAttribute("points", points(shape[k]));
        const colour = (paint(tone, SIDE[k]) as Record<string, string>)["--on"];
        const style = (f as SVGElement).style;
        if (style.getPropertyValue("--on") !== colour) style.setProperty("--on", colour);
      });
    });
    gate.current.forEach((el, r) => el?.setAttribute("opacity", Math.round(g) === r && g < S - 0.4 ? "1" : "0"));
  }, []);
  const half = (S * STEP) / 2 + 12;
  return (
    <Picture label="A field of mixed-up blocks. A bright gate passes over it and leaves the blocks sorted into neat steps." viewBox="-290 -205 580 385" draw={draw}>
      {Array.from({ length: S }, (_, i) => (
        <g key={i}>
          {CUBES.filter((c) => c.i === i).map((c) => (
            <g key={c.j} ref={(e) => (refs.current[i * S + c.j] = e)}>
              {faces(at(i), at(c.j), 32, c.after).map((f, k) => (
                <polygon key={k} className="iso-f" points={points(f)} style={paint(c.tidy, SIDE[k])} />
              ))}
            </g>
          ))}
          <g ref={(e) => (gate.current[i] = e)} opacity={0}>
            <polygon points={points([iso(at(i) + 20, -half, 0), iso(at(i) + 20, half, 0), iso(at(i) + 20, half, 116), iso(at(i) + 20, -half, 116)])} fill="hsl(var(--signal))" fillOpacity={0.22} stroke="hsl(var(--signal))" strokeWidth={4} strokeLinejoin="round" />
          </g>
        </g>
      ))}
    </Picture>
  );
};

/* ───────────── digital transformation: the tower is replaced block by block and never comes down ───────────── */

const B = 82;
const BLOCKS = [0, 1, 2].flatMap((z) => [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => ({ i, j, z })));
const ORDER = [3, 6, 9, 1, 7, 10, 2, 5, 11, 0, 4, 8];
const Tower = () => {
  const old = useRef<(SVGGElement | null)[]>([]);
  const fresh = useRef<(SVGGElement | null)[]>([]);
  const draw = useCallback((p: number) => {
    BLOCKS.forEach((b, n) => {
      const start = 0.26 + ORDER.indexOf(n) * 0.048;
      const out = part(p, start, start + 0.13);
      const into = part(p, start + 0.05, start + 0.18);
      const dir: Point = b.i ? iso(1, 0) : iso(0, 1);
      const back = !b.i && !b.j;
      old.current[n]?.setAttribute("transform", back ? "" : `translate(${(dir[0] * 150 * out).toFixed(1)} ${(dir[1] * 150 * out).toFixed(1)})`);
      old.current[n]?.setAttribute("opacity", (1 - out).toFixed(2));
      fresh.current[n]?.setAttribute("transform", back ? "" : `translate(${(dir[0] * 110 * (1 - into)).toFixed(1)} ${(dir[1] * 110 * (1 - into)).toFixed(1)})`);
      fresh.current[n]?.setAttribute("opacity", Math.min(1, into * 1.6).toFixed(2));
    });
  }, []);
  const tone = (b: { i: number; j: number; z: number }): Tone => (["deep", "sage", "white"] as Tone[])[(b.i + b.j * 2 + b.z) % 3];
  const mid = 41;
  return (
    <Picture label="A tower of old blocks. Each block slides out and a new one slides in, while the light on top stays on." viewBox="-290 -320 580 460" draw={draw}>
      <Box w={250} d={250} z={-14} h={14} tone="deep" />
      {BLOCKS.map((b, n) => {
        const place = { x: (b.i - 0.5) * B, y: (b.j - 0.5) * B, z: b.z * 60, w: B - 2, d: B - 2, h: 58 };
        return (
          <g key={n}>
            <g ref={(e) => (old.current[n] = e)} className="iso-off" opacity={0}>
              <Box {...place} tone="tint" />
              {b.i === 1 && (
                <Flat x={place.x + mid - 1} y={place.y + mid} z={place.z + 58} on="right">
                  <Ink d="M12 8l14 16l-6 10l16 14M50 12l-8 14" width={2} />
                </Flat>
              )}
            </g>
            <g ref={(e) => (fresh.current[n] = e)}>
              <Box {...place} tone={tone(b)} />
              {b.j === 1 && (
                <Flat x={place.x - mid + 1} y={place.y + mid - 1} z={place.z + 58} on="left">
                  <Ink d={rect(14, 18, 20, 22, 2)} tone={tone(b) === "white" ? "mint" : "signal"} />
                  <Ink d={rect(46, 18, 20, 22, 2)} tone={tone(b) === "white" ? "mint" : "signal"} />
                </Flat>
              )}
            </g>
          </g>
        );
      })}
      <Drum z={180} r={20} h={10} tone="ink" />
      <Drum z={190} r={12} h={26} tone="signal" />
      <Flat z={216}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
          <path key={k} d="M28 0H44" transform={`rotate(${k * 45})`} stroke="hsl(var(--signal))" strokeWidth={5} strokeLinecap="round" />
        ))}
      </Flat>
    </Picture>
  );
};

/* ───────────── consulting: the one route through ───────────── */

const G = 40;
/** Walls on a 7 by 7 grid, as [x, y, length] in cells */
const ACROSS: [number, number, number][] = [[0, 0, 7], [1, 1, 2], [4, 1, 2], [0, 2, 2], [3, 2, 1], [5, 2, 2], [1, 3, 3], [2, 4, 1], [4, 4, 2], [0, 5, 2], [3, 5, 2], [1, 6, 3], [5, 6, 1], [0, 7, 7]];
const DOWN: [number, number, number][] = [[0, 1, 6], [3, 1, 1], [4, 0, 1], [6, 1, 1], [2, 1, 1], [5, 2, 2], [4, 3, 1], [1, 3, 1], [2, 4, 1], [6, 4, 2], [3, 5, 1], [5, 5, 1], [7, 0, 6]];
const Maze = () => {
  const path = useRef<SVGPathElement>(null);
  const ball = useRef<SVGGElement>(null);
  const flag = useRef<SVGGElement>(null);
  const route = SOLVED.map(([a, b]) => iso((a + 0.5 - 3.5) * G, (b + 0.5 - 3.5) * G));
  const draw = useCallback((p: number) => {
    const t = part(p, 0.24, 0.97);
    path.current?.setAttribute("stroke-dashoffset", (100 - 100 * t).toFixed(2));
    const total = path.current?.getTotalLength() ?? 0;
    const at = path.current?.getPointAtLength(total * t);
    if (at) ball.current?.setAttribute("transform", `translate(${at.x.toFixed(1)} ${at.y.toFixed(1)})`);
    flag.current?.setAttribute("transform", `translate(0 ${(-14 * part(p, 0.93, 1)).toFixed(1)})`);
  }, []);
  const [ex, ey] = route[route.length - 1];
  const walls = [
    ...ACROSS.map(([x, y, n]) => ({ x: (x + n / 2 - 3.5) * G, y: (y - 3.5) * G, w: n * G + 7, d: 7 })),
    ...DOWN.map(([x, y, n]) => ({ x: (x - 3.5) * G, y: (y + n / 2 - 3.5) * G, w: 7, d: n * G + 7 })),
  ].sort((a, b) => a.x + a.w / 2 + a.y + a.d / 2 - (b.x + b.w / 2 + b.y + b.d / 2));
  return (
    <Picture label="A maze seen from above, with one clear route drawn from the entrance to a flag" viewBox="-290 -190 580 370" draw={draw}>
      <Box w={7 * G + 40} d={7 * G + 40} z={-14} h={14} tone="deep" />
      <path ref={path} d={line(route)} pathLength={100} strokeDasharray="100" fill="none" stroke="hsl(var(--signal))" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
      {walls.map((w, i) => (
        <Box key={i} {...w} h={11} tone="mint" />
      ))}
      <g ref={ball} transform={`translate(${ex} ${ey})`}>
        <circle cy={-7} r={10} fill="hsl(var(--surface))" />
      </g>
      <g ref={flag}>
        <path d={`M${ex} ${ey}V${ey - 62}`} stroke="hsl(var(--surface))" strokeWidth={5} strokeLinecap="round" />
        <path d={`M${ex} ${ey - 62}l38 12l-38 13Z`} fill="hsl(var(--surface))" />
      </g>
    </Picture>
  );
};

/** Works out the route from the walls, so the line can never cross one */
const SOLVED = (() => {
  const across = new Set(ACROSS.flatMap(([x, y, n]) => Array.from({ length: n }, (_, k) => `${x + k},${y}`)));
  const down = new Set(DOWN.flatMap(([x, y, n]) => Array.from({ length: n }, (_, k) => `${x},${y + k}`)));
  const open = (x: number, y: number, dx: number, dy: number) => (dx ? !down.has(`${dx > 0 ? x + 1 : x},${y}`) : !across.has(`${x},${dy > 0 ? y + 1 : y}`));
  const from = new Map<string, string>([["0,0", ""]]);
  const queue: [number, number][] = [[0, 0]];
  while (queue.length) {
    const [x, y] = queue.shift()!;
    for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
      const [a, b] = [x + dx, y + dy];
      if (a < 0 || b < 0 || a > 6 || b > 6 || from.has(`${a},${b}`) || !open(x, y, dx, dy)) continue;
      from.set(`${a},${b}`, `${x},${y}`);
      queue.push([a, b]);
    }
  }
  const out: [number, number][] = [];
  for (let at = "6,6"; at; at = from.get(at) ?? "") out.unshift(at.split(",").map(Number) as [number, number]);
  return [[-1, 0] as [number, number], ...out, [7, 6] as [number, number]];
})();

const PANELS = [
  { title: "Custom software and websites", text: "Designed and built around the way you work.", art: <Software />, look: "bg-tint" },
  { title: "AI deployment", text: "AI that reads, sorts and answers, with your people in charge.", art: <Sorting />, look: "bg-deep text-on-deep" },
  { title: "Digital transformation", text: "Old systems replaced piece by piece. The lights stay on.", art: <Tower />, look: "bg-mint" },
  { title: "IT and AI consulting", text: "What to build, what to buy and what to leave alone.", art: <Maze />, look: "bg-signal text-signal-ink" },
];

export const Services = () => (
  <section id="services" aria-label="Services" className="grid md:grid-cols-2">
    {PANELS.map((s, i) => (
      <div key={s.title} className={`flex flex-col gap-8 overflow-hidden px-5 pb-12 pt-14 sm:px-8 md:pb-16 md:pt-20 ${i % 2 ? "xl:pr-[max(2rem,calc(50vw-36rem))] xl:pl-16" : "xl:pl-[max(2rem,calc(50vw-36rem))] xl:pr-16"} ${s.look}`}>
        <div>
          <h2 className="heading-lg max-w-[15ch] sm:max-w-md">{s.title}</h2>
          <p className="mt-4 max-w-sm text-lg leading-snug opacity-90">{s.text}</p>
          {i === 0 && (
            <Link to="/custom-software/" className="text-link mt-4 inline-block">
              See before and after
            </Link>
          )}
        </div>
        <div className="mt-auto">{s.art}</div>
      </div>
    ))}
  </section>
);
