import { useCallback, useRef, useState, type ReactNode } from "react";
import { markPath } from "@/lib/eden";
import { useScrollProgress } from "@/lib/useScrollProgress";
import { Box, Drum, Face, Flat, Ink, iso, line, part, rect, type Point } from "@/components/iso/kit";

/*
 * Eight separate things a business runs on, each on its own island with loose cables between them.
 * Scrolling slides them together into one board, lights the wiring, and lifts the finished
 * product out of the middle. The visitor then chooses what shape that product takes.
 */

const T = 100; // one tile
const PLATE = 14;

/* ───────────── the eight things ───────────── */

const Server = () => (
  <>
    <Box z={PLATE} w={46} d={46} h={96} tone="sage" />
    <Flat x={-23} y={23} z={PLATE + 96} on="left">
      {[10, 30, 50, 70].map((v) => (
        <g key={v}>
          <Ink d={rect(6, v, 34, 13, 2)} tone="deep" />
          <Ink d={rect(31, v + 5, 5, 4)} tone="signal" />
        </g>
      ))}
    </Flat>
  </>
);
const Data = () => (
  <>
    {[0, 27, 54].map((z, i) => (
      <Drum key={z} z={PLATE + z} r={29} h={22} tone={i === 1 ? "signal" : "mint"} />
    ))}
  </>
);
const Machine = () => {
  const a = iso(0, 0, PLATE + 26);
  const b: Point = [a[0] - 26, a[1] - 46];
  const c: Point = [b[0] + 50, b[1] - 16];
  return (
    <>
      <Drum z={PLATE} r={24} h={16} tone="ink" />
      <Drum z={PLATE + 16} r={14} h={10} tone="ink" />
      <Ink d={line([a, b, c])} tone="signal" width={13} />
      <Ink d={line([c, [c[0], c[1] + 15]])} tone="ink" width={7} />
      <Ink d={`M${c[0] - 9} ${c[1] + 26}v-9h18v9`} tone="ink" width={4} />
      {[a, b, c].map(([x, y], i) => (
        <circle key={i} className="iso-f" cx={x} cy={y} r={6} style={{ "--on": "hsl(var(--ink))", "--off": "hsl(var(--graphite))" } as object} />
      ))}
    </>
  );
};
const Mast = () => {
  const [x, y] = iso(0, 0, PLATE);
  return (
    <>
      <Box z={PLATE} w={30} d={30} h={8} tone="ink" />
      <Ink d={`M${x - 13} ${y - 8}L${x} ${y - 104}L${x + 13} ${y - 8}M${x - 10} ${y - 30}L${x + 7} ${y - 52}L${x - 5} ${y - 70}L${x + 3} ${y - 84}M${x + 10} ${y - 30}L${x - 7} ${y - 52}L${x + 5} ${y - 70}L${x - 3} ${y - 84}`} tone="sage" width={3} />
      <Ink d={`M${x - 15} ${y - 92}a21 21 0 0 1 0 -28M${x + 15} ${y - 92}a21 21 0 0 0 0 -28M${x - 26} ${y - 84}a37 37 0 0 1 0 -44M${x + 26} ${y - 84}a37 37 0 0 0 0 -44`} tone="signal" width={3.5} />
      <circle className="iso-f" cx={x} cy={y - 106} r={6} style={{ "--on": "hsl(var(--signal))", "--off": "hsl(var(--graphite))" } as object} />
    </>
  );
};
/** An old desktop computer */
const Desktop = () => (
  <>
    <Box y={-8} z={PLATE} w={62} d={44} h={14} tone="tint" />
    <Box y={-10} z={PLATE + 14} w={54} d={36} h={46} tone="tint" />
    <Flat x={-27} y={8} z={PLATE + 60} on="left">
      <Ink d={rect(6, 6, 42, 32, 4)} tone="deep" />
      <Ink d="M12 15h16M12 22h26M12 29h11" tone="mint" width={2.5} />
    </Flat>
    <Box y={32} z={PLATE} w={58} d={18} h={5} tone="tint" />
  </>
);
const Handset = () => (
  <>
    <Box z={PLATE} w={34} d={26} h={6} tone="ink" />
    <Box z={PLATE + 6} w={48} d={8} h={90} tone="ink" />
    <Flat x={-24} y={4} z={PLATE + 96} on="left">
      <Ink d={rect(4, 5, 40, 78, 3)} tone="mint" />
      <Ink d={rect(9, 13, 30, 22, 3)} tone="signal" />
      {[[9, 41], [26, 41], [9, 58], [26, 58]].map(([a, b]) => (
        <Ink key={`${a}${b}`} d={rect(a, b, 13, 13, 3)} tone="white" />
      ))}
    </Flat>
  </>
);
const Camera = () => (
  <>
    <Drum z={PLATE} r={14} h={6} tone="ink" />
    <Drum z={PLATE + 6} r={4} h={26} tone="ink" />
    <Box z={PLATE + 30} w={28} d={54} h={26} tone="white" />
    <Flat x={-14} y={27} z={PLATE + 56} on="left">
      <circle className="iso-f" cx={14} cy={13} r={9.5} style={{ "--on": "hsl(var(--ink))", "--off": "hsl(var(--graphite))" } as object} />
      <circle className="iso-f" cx={14} cy={13} r={4} style={{ "--on": "hsl(var(--signal))", "--off": "hsl(var(--line))" } as object} />
    </Flat>
  </>
);
const Site = () => {
  const roof = (x: number) => {
    const z = PLATE + 44;
    return (
      <g key={x}>
        <Face tone="mint" pts={[iso(x, -32, z + 22), iso(x, 32, z + 22), iso(x + 24, 32, z), iso(x + 24, -32, z)]} />
        <Face tone="sage" side={1} pts={[iso(x, 32, z), iso(x, 32, z + 22), iso(x + 24, 32, z)]} />
      </g>
    );
  };
  return (
    <>
      <Box z={PLATE} w={72} d={64} h={44} tone="sage" />
      {[-36, -12, 12].map(roof)}
      <Flat x={-36} y={32} z={PLATE + 44} on="left">
        <Ink d={rect(8, 10, 24, 34)} tone="deep" />
        <Ink d={rect(42, 10, 22, 14)} tone="signal" />
      </Flat>
    </>
  );
};

type Thing = { name: string; at: [number, number]; wide: [number, number]; tall: [number, number]; art: ReactNode };
/** Back to front. `wide` and `tall` are where each island starts on wide and tall screens, in tiles. */
const THINGS: Thing[] = [
  { name: "Networks", at: [-1, -1], wide: [-2.71, -1.39], tall: [-2.65, -2.65], art: <Mast /> },
  { name: "Servers", at: [0, -1], wide: [-1.39, -2.71], tall: [-0.73, -3.17], art: <Server /> },
  { name: "Databases", at: [-1, 0], wide: [-3.11, 0.71], tall: [-3.17, -0.73], art: <Data /> },
  { name: "Machines", at: [1, -1], wide: [0.71, -3.11], tall: [1.52, -0.92], art: <Machine /> },
  { name: "Old software", at: [-1, 1], wide: [-0.61, 3.21], tall: [-0.92, 1.52], art: <Desktop /> },
  { name: "Apps", at: [1, 0], wide: [3.21, -0.61], tall: [3.77, 1.33], art: <Handset /> },
  { name: "Sites", at: [0, 1], wide: [1.49, 2.81], tall: [1.33, 3.77], art: <Site /> },
  { name: "Cameras", at: [1, 1], wide: [2.81, 1.49], tall: [3.00, 3.00], art: <Camera /> },
];

/* ───────────── cables ───────────── */

const N = 72;
/** A loose cable from one island to another, looping about on the floor */
const loose = (from: [number, number], to: [number, number], k: number): Point[] =>
  Array.from({ length: N + 1 }, (_, i) => {
    const t = i / N;
    const sag = Math.sin(Math.PI * t);
    const s = k * 2.4;
    return [
      (from[0] + (to[0] - from[0]) * t) * T + sag * (95 * Math.sin(t * 9 + s) + 46 * Math.sin(t * 17 + s * 2)),
      (from[1] + (to[1] - from[1]) * t) * T + sag * (95 * Math.cos(t * 8 + s * 1.3) + 46 * Math.cos(t * 19 + s)),
    ];
  });
/** The same cable once it is wired in: square to the board, into the middle */
const wired = ([i, j]: [number, number]): Point[] => {
  const pts: Point[] = i && j ? [[i * 72, j * 72], [i * 72, j * 20], [i * 16, j * 20]] : [[i * 100, j * 100], [i * 60, j * 60], [i * 16, j * 16]];
  const lens = [0, 1].map((n) => Math.hypot(pts[n + 1][0] - pts[n][0], pts[n + 1][1] - pts[n][1]));
  return Array.from({ length: N + 1 }, (_, n) => {
    let d = (n / N) * (lens[0] + lens[1]);
    const s = d > lens[0] ? 1 : 0;
    if (s) d -= lens[0];
    const t = d / lens[s];
    return [pts[s][0] + (pts[s + 1][0] - pts[s][0]) * t, pts[s][1] + (pts[s + 1][1] - pts[s][1]) * t];
  });
};
const TIDY = THINGS.map((t) => wired(t.at));
const LOOSE = (["wide", "tall"] as const).map((form) => THINGS.map((t, k) => loose(t[form], THINGS[(k * 3 + 4) % 8][form], k)));

/* ───────────── what it becomes ───────────── */

/** A floating sheet, with artwork laid on it. Its middle is at 0, 0. */
const Slab = ({ w, d, tone = "white", children }: { w: number; d: number; tone?: "white" | "ink"; children: ReactNode }) => (
  <>
    <Box w={w} d={d} h={9} tone={tone} />
    <Flat x={-w / 2} y={-d / 2} z={9}>
      {children}
    </Flat>
  </>
);
const bars = [26, 44, 34, 62, 52, 80];
const OUTCOMES: { name: string; line: string; art: ReactNode }[] = [
  {
    name: "Platform",
    line: "One place to run the whole operation.",
    art: (
      <>
        <Slab w={230} d={170}>
          <Ink d={rect(0, 0, 44, 170)} tone="deep" />
          {[18, 40, 62, 84].map((v, i) => <Ink key={v} d={rect(10, v, 24, 9, 4)} tone={i ? "sage" : "signal"} />)}
          <Ink d={rect(58, 14, 74, 10, 5)} tone="ink" />
          <Ink d={rect(58, 40, 100, 58, 6)} tone="mint" />
          <Ink d={rect(58, 110, 72, 44, 6)} tone="tint" />
          <Ink d={rect(142, 110, 72, 44, 6)} tone="tint" />
          <Ink d="M68 82l20 -16l18 8l22 -22l18 10" tone="deep" width={4} />
          <Ink d={rect(170, 40, 44, 58, 6)} tone="signal" />
        </Slab>
      </>
    ),
  },
  {
    name: "Website",
    line: "A site that does the work, not just a brochure.",
    art: (
      <Slab w={230} d={170}>
        <Ink d={rect(0, 0, 230, 18)} tone="tint" />
        {[10, 20, 30].map((v) => <Ink key={v} d={rect(v, 6, 6, 6, 3)} tone="sage" />)}
        <Ink d={rect(0, 18, 230, 82)} tone="mint" />
        <Ink d={rect(16, 34, 92, 11, 5)} tone="deep" />
        <Ink d={rect(16, 51, 66, 11, 5)} tone="deep" />
        <Ink d={rect(16, 74, 42, 14, 7)} tone="signal" />
        <Ink d="M138 100l32 -44l22 24l14 -14l24 34Z" tone="sage" />
        <circle cx={196} cy={42} r={10} fill="hsl(var(--signal))" />
        {[16, 86, 156].map((v) => <g key={v}><Ink d={rect(v, 114, 58, 26, 4)} tone="tint" /><Ink d={rect(v, 147, 40, 7, 3)} tone="sage" /></g>)}
      </Slab>
    ),
  },
  {
    name: "Mobile app",
    line: "In your team's pocket, or your customers'.",
    art: (
      <Slab w={208} d={108} tone="ink">
        <Ink d={rect(8, 7, 192, 94, 9)} tone="white" />
        <Ink d={rect(8, 7, 62, 94, 9)} tone="mint" />
        <circle cx={39} cy={54} r={22} fill="hsl(var(--deep-raised))" />
        <path d="M39 38v16l11 8" fill="none" stroke="hsl(var(--signal))" strokeWidth={5} strokeLinecap="round" />
        {[84, 112, 140].map((v, i) => <Ink key={v} d={rect(v, 18, 19, 72, 5)} tone={i === 1 ? "signal" : "tint"} />)}
        <Ink d={rect(174, 30, 14, 48, 7)} tone="deep" />
      </Slab>
    ),
  },
  {
    name: "Dashboard",
    line: "Live numbers from every part of the business.",
    art: (
      <>
        <Slab w={230} d={170}>
          <Ink d={rect(14, 14, 80, 10, 5)} tone="ink" />
          <Ink d={rect(14, 36, 202, 60, 6)} tone="tint" />
          <Ink d={rect(14, 112, 94, 42, 6)} tone="mint" />
          <Ink d={rect(122, 112, 94, 42, 6)} tone="tint" />
          <Ink d="M132 140l18 -14l16 8l20 -16l18 6" tone="deep" width={4} />
        </Slab>
        {bars.map((h, i) => <Box key={i} x={-84 + i * 33} y={-19} z={9} w={20} d={20} h={h} tone={i === 5 ? "signal" : "sage"} />)}
      </>
    ),
  },
  {
    name: "AI assistant",
    line: "Ask it anything your systems know.",
    art: (
      <>
        <Slab w={230} d={170}>
          <Ink d={rect(16, 18, 118, 38, 12)} tone="tint" />
          <Ink d="M30 33h84M30 42h56" tone="sage" width={5} />
          <Ink d={rect(78, 68, 136, 38, 12)} tone="deep" />
          <Ink d="M94 83h102M94 92h70" tone="mint" width={5} />
          <Ink d={rect(16, 124, 198, 28, 14)} tone="tint" />
          <Ink d={rect(186, 128, 20, 20, 10)} tone="signal" />
        </Slab>
      </>
    ),
  },
];

/* ───────────── the scene ───────────── */

const CAPTIONS = ["Separate systems, apps and machines.", "We connect them, new and old.", "You get one system, in the shape you need."];

export const Connect = () => {
  const wrap = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const plates = useRef<(SVGGElement | null)[]>([]);
  const things = useRef<(SVGGElement | null)[]>([]);
  const names = useRef<(SVGTextElement | null)[]>([]);
  const cables = useRef<(SVGPathElement | null)[]>([]);
  const view = useRef<SVGGElement>(null);
  const core = useRef<SVGGElement>(null);
  const corePlate = useRef<SVGGElement>(null);
  const lift = useRef<SVGGElement>(null);
  const posts = useRef<SVGPathElement>(null);
  const [stage, setStage] = useState(2);
  const [pick, setPick] = useState(0);

  const draw = useCallback((p: number) => {
    const el = svg.current;
    if (!el) return;
    const tall = el.clientWidth < el.clientHeight * 1.05;
    const box = tall ? "-320 -405 640 800" : "-450 -385 900 700";
    if (el.getAttribute("viewBox") !== box) el.setAttribute("viewBox", box);
    const near = part(p, 0.3, 0.82); // move closer as the pieces come together
    view.current?.setAttribute("transform", `translate(0 ${(near * (tall ? 118 : 88)).toFixed(1)}) scale(${(1 + 0.2 * near).toFixed(3)})`);
    const mess = LOOSE[tall ? 1 : 0];

    THINGS.forEach((t, k) => {
      const m = part(p, 0.08 + k * 0.03, 0.42 + k * 0.03);
      const start = tall ? t.tall : t.wide;
      const [x, y] = iso((start[0] + (t.at[0] - start[0]) * m) * T, (start[1] + (t.at[1] - start[1]) * m) * T);
      const move = `translate(${x.toFixed(1)} ${y.toFixed(1)})`;
      const off = m < 0.96;
      plates.current[k]?.setAttribute("transform", `${move} scale(${(0.9 + 0.1 * m).toFixed(3)})`);
      plates.current[k]?.classList.toggle("iso-off", off);
      things.current[k]?.setAttribute("transform", move);
      things.current[k]?.classList.toggle("iso-off", off);
      names.current[k]?.setAttribute("transform", move);
      names.current[k]?.setAttribute("opacity", (1 - part(m, 0.05, 0.4)).toFixed(2));

      const c = part(p, 0.12 + k * 0.03, 0.56 + k * 0.02);
      const pts = mess[k].map(([a, b], i) => iso(a + (TIDY[k][i][0] - a) * c, b + (TIDY[k][i][1] - b) * c, PLATE * c));
      cables.current[k]?.setAttribute("d", line(pts));
    });
    const lit = p > 0.62;
    el.classList.toggle("iso-lit", lit);

    const c = part(p, 0.4, 0.62);
    corePlate.current?.setAttribute("transform", `scale(${c.toFixed(3)})`);
    core.current?.setAttribute("transform", `scale(${c.toFixed(3)})`);

    const up = part(p, 0.7, 0.92);
    const z = 40 + 220 * up;
    lift.current?.setAttribute("transform", `translate(0 ${(-z).toFixed(1)}) scale(${(0.25 + 0.87 * up).toFixed(3)})`);
    lift.current?.setAttribute("opacity", part(p, 0.68, 0.76).toFixed(2));
    posts.current?.setAttribute("d", [[-20, 20], [20, 20], [20, -20]].map(([a, b]) => line([iso(a, b, 34), iso(a * (1 + 3 * up), b * (1 + 2.4 * up), z)])).join(""));
    posts.current?.setAttribute("opacity", part(p, 0.7, 0.8).toFixed(2));
    setStage(p < 0.3 ? 0 : p < 0.7 ? 1 : 2);
  }, []);
  useScrollProgress(wrap, "pin", draw);

  return (
    <section ref={wrap} id="connect" className="relative bg-paper motion-safe:h-[330vh]">
      <div className="page grid grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] gap-x-8 overflow-hidden pb-5 pt-20 motion-safe:sticky motion-safe:top-0 motion-safe:h-[100svh] md:pt-24 beside:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] beside:grid-rows-[1fr_auto_auto_1fr] lg:pb-8">
        <h2 className="heading-xl beside:row-start-2 max-[359px]:text-[2.1rem] beside:text-[clamp(2.1rem,4.3vw,3.75rem)]">Many systems in. One comes out.</h2>

        <div className="relative min-h-0 motion-reduce:min-h-[24rem] beside:col-start-2 beside:row-span-4 beside:row-start-1 lg:-mr-10 xl:-mr-16">
          <svg
            ref={svg}
            viewBox="-450 -385 900 700"
            className="iso-lit absolute inset-0 h-full w-full"
            role="img"
            aria-label={`Servers, databases, networks, machines, cameras, sites, apps and old software start as separate islands joined by tangled cables. They slide together into one board, and a finished ${OUTCOMES[pick].name.toLowerCase()} rises from the middle.`}
          >
            <g ref={view} transform="translate(0 100) scale(1.2)">
            <g ref={corePlate}>
              <Box w={T} d={T} h={PLATE} tone="deep" />
            </g>
            {THINGS.map((t, k) => (
              <g key={t.name} ref={(e) => (plates.current[k] = e)} transform={`translate(${iso(t.at[0] * T, t.at[1] * T).join(" ")})`}>
                <Box w={T} d={T} h={PLATE} tone="deep" />
              </g>
            ))}
            {THINGS.map((t, k) => (
              <path key={t.name} ref={(e) => (cables.current[k] = e)} d={line(TIDY[k].map(([a, b]) => iso(a, b, PLATE)))} className={`iso-cable ${k === 3 ? "iso-lead" : ""}`} fill="none" strokeLinejoin="round" strokeLinecap="round" />
            ))}
            {THINGS.map((t, k) => (
              <path key={t.name} d={line(TIDY[k].map(([a, b]) => iso(a, b, PLATE)))} className="iso-pulse" fill="none" strokeLinecap="round" pathLength={100} style={{ animationDelay: `${-k * 0.37}s` }} />
            ))}
            {THINGS.map((t, k) => (
              <g key={t.name}>
                {k === 4 && (
                  <g ref={core}>
                    <Box z={PLATE} w={48} d={48} h={20} tone="signal" />
                    <Flat z={PLATE + 20}>
                      <g transform="rotate(-45) translate(0 -3) scale(21)" fill="none" stroke="hsl(var(--ink))" strokeWidth={0.07}>
                        {[0, 3, 6, 9].map((s) => <path key={s} d={markPath(s, 60)} />)}
                      </g>
                    </Flat>
                  </g>
                )}
                <g ref={(e) => (things.current[k] = e)} transform={`translate(${iso(t.at[0] * T, t.at[1] * T).join(" ")})`}>
                  {t.art}
                </g>
              </g>
            ))}
            {THINGS.map((t, k) => (
              <text key={t.name} ref={(e) => (names.current[k] = e)} className="iso-name" textAnchor="middle" opacity={0} transform={`translate(${iso(t.at[0] * T, t.at[1] * T).join(" ")})`} y={88}>
                {t.name}
              </text>
            ))}
            <path ref={posts} fill="none" stroke="hsl(var(--signal))" strokeWidth={2.5} strokeDasharray="1 7" strokeLinecap="round" d={line([iso(-20, 20, 34), iso(-80, 68, 260)])} />
            <g ref={lift} transform="translate(0 -260) scale(1.12)">
              <g key={pick} className="iso-rise">
                {OUTCOMES[pick].art}
              </g>
            </g>
            </g>
          </svg>
        </div>

        <div className="z-10 min-h-[8.5rem] beside:row-start-3 beside:mt-4 lg:mt-8 lg:min-h-[13rem]">
          <p className="max-w-sm text-lg leading-snug text-graphite max-[374px]:text-base lg:text-xl lg:leading-snug" aria-live="off">
            {CAPTIONS[stage]}
          </p>
          <div className={`mt-4 transition-opacity duration-500 ${stage === 2 ? "" : "invisible opacity-0"}`}>
            <div className="flex flex-wrap gap-2" role="group" aria-label="What it becomes">
              {OUTCOMES.map((o, i) => (
                <button
                  key={o.name}
                  type="button"
                  aria-pressed={i === pick}
                  onClick={() => setPick(i)}
                  className={`min-h-10 rounded-full border px-4 text-[15px] max-[359px]:min-h-9 max-[359px]:px-3 max-[359px]:text-[13px] font-medium transition-colors ${i === pick ? "border-ink bg-ink text-paper" : "border-ink/25 text-ink hover:border-ink"}`}
                >
                  {o.name}
                </button>
              ))}
            </div>
            <p className="mt-3 leading-snug hidden lg:block">{OUTCOMES[pick].line}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
