import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { markPath } from "@/lib/eden";
import { orderLink } from "@/lib/offers";

/*
 * Custom work, told as problems. Pick the one that sounds like you and see it drawn before and after.
 * Each drawing is 320 by 240, "before" in outline and "after" solid.
 */

const L = { fill: "none", stroke: "hsl(var(--graphite))", strokeWidth: 1.5, strokeLinecap: "round" as const };
const ink = "hsl(var(--ink))";
const sage = "hsl(var(--sage))";
const signal = "hsl(var(--signal))";
const surface = "hsl(var(--surface))";
const tint = "hsl(var(--tint))";

const Art = ({ children, label }: { children: ReactNode; label: string }) => (
  <svg viewBox="0 0 320 240" className="w-full" role="img" aria-label={label}>
    {children}
  </svg>
);

const text = (x: number, y: number, value: string, extra: object = {}) => (
  <text x={x} y={y} fontSize="13" fill={ink} {...extra}>
    {value}
  </text>
);

const Sheets = () => (
  <Art label="Three overlapping spreadsheets with clashing versions">
    {[[26, 60, -7, "Orders_v5"], [104, 26, 5, "Orders_v6_new"], [66, 94, -2, "Orders_v7_FINAL"]].map(([x, y, r, name], k) => (
      <g key={k} transform={`translate(${x} ${y}) rotate(${r})`}>
        <rect width="186" height="116" fill={surface} {...L} style={{ fill: surface }} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${28 + i * 22} H186`} {...L} strokeWidth={1} />)}
        {[62, 124].map((i) => <path key={i} d={`M${i} 28 V116`} {...L} strokeWidth={1} />)}
        {text(10, 19, String(name))}
        {k === 2 && <rect x="63" y="51" width="60" height="20" fill={signal} />}
        {k === 2 && text(72, 65, "#REF!")}
      </g>
    ))}
  </Art>
);
const App = () => (
  <Art label="One app with a menu and a clean list of orders">
    <rect x="22" y="26" width="276" height="188" rx="12" fill={surface} stroke={ink} strokeWidth="1.5" />
    <path d="M34 26 H92 V214 H34 a12 12 0 0 1 -12 -12 V38 a12 12 0 0 1 12 -12Z" fill={ink} />
    {["Orders", "Stock", "Staff"].map((t, i) => <g key={t}>{i === 0 && <rect x="30" y="52" width="54" height="24" rx="5" fill={signal} />}{text(37, 68 + i * 32, t, { fill: i ? "hsl(var(--paper))" : "hsl(var(--signal-ink))" })}</g>)}
    {[["1042", "Packed"], ["1043", "On the way"], ["1044", "Delivered"], ["1045", "New"]].map(([a, b], i) => (
      <g key={a}>
        <path d={`M108 ${84 + i * 36} H284`} stroke="hsl(var(--line))" />
        {text(108, 68 + i * 36, a)}
        <rect x="186" y={52 + i * 36} width="98" height="24" rx="12" fill={i === 3 ? signal : tint} />
        {text(235, 68 + i * 36, b, { textAnchor: "middle", fill: i === 3 ? "hsl(var(--signal-ink))" : ink })}
      </g>
    ))}
  </Art>
);

const Pdf = () => (
  <Art label="A stack of paper invoices waiting to be typed in">
    {[[70, 22, 6], [58, 30, -4], [64, 26, 1]].map(([x, y, r], k) => (
      <g key={k} transform={`rotate(${r} 150 120)`}>
        <rect x={x} y={y} width="170" height="196" {...L} style={{ fill: surface }} />
        {k === 2 && (
          <>
            {text(80, 56, "INVOICE", { fontWeight: 600 })}
            {[78, 94, 110, 126, 142].map((v, i) => <path key={v} d={`M80 ${v} H${[210, 196, 216, 170, 204][i]}`} {...L} />)}
            {text(80, 182, "Total")}
            {text(170, 182, "£4,860")}
          </>
        )}
      </g>
    ))}
  </Art>
);
const Fields = () => (
  <Art label="The same invoice with its details picked out and filled in">
    <rect x="22" y="30" width="118" height="180" fill={surface} stroke={ink} strokeWidth="1.5" />
    {[52, 66, 80].map((v, i) => <path key={v} d={`M34 ${v} H${[126, 112, 120][i]}`} {...L} />)}
    {[[34, 96, 62], [34, 128, 80], [34, 176, 50]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height="16" fill={signal} />)}
    {[["Supplier", "Holt Timber"], ["Due", "20 January"], ["Total", "£4,860"]].map(([k, v], i) => (
      <g key={k}>
        <path d={`M${[96, 114, 84][i]} ${[104, 136, 184][i]} C 140 ${[104, 136, 184][i]}, 132 ${62 + i * 58}, 160 ${62 + i * 58}`} fill="none" stroke={sage} strokeWidth="1.5" />
        <rect x="160" y={40 + i * 58} width="138" height="44" rx="8" fill={surface} stroke={ink} strokeWidth="1.5" />
        {text(170, 57 + i * 58, k, { fontSize: 11, fill: "hsl(var(--graphite))" })}
        {text(170, 74 + i * 58, v)}
      </g>
    ))}
  </Art>
);

const TOOLS_AT = [[58, 48, "Shop"], [262, 56, "Accounts"], [160, 120, "Email"], [54, 188, "Stock"], [262, 190, "CRM"]] as const;
const Islands = () => (
  <Art label="Five tools joined by a knot of lines">
    {[0, 4, 7].map((s) => <path key={s} d={markPath(s, 120, 0.12)} transform="translate(160 118) scale(92 78)" {...L} strokeWidth={1.3} vectorEffect="non-scaling-stroke" />)}
    {TOOLS_AT.map(([x, y, t]) => <g key={t}><rect x={x - 42} y={y - 18} width="84" height="36" rx="4" {...L} style={{ fill: surface }} />{text(x, y + 5, t, { textAnchor: "middle" })}</g>)}
  </Art>
);
const Hub = () => (
  <Art label="The same five tools connected through one centre">
    {TOOLS_AT.filter((t) => t[2] !== "Email").map(([x, y, t]) => <path key={t} d={`M${x} ${y} L160 120`} stroke={sage} strokeWidth="2" />)}
    <circle cx="160" cy="120" r="40" fill={ink} />
    {text(160, 117, "One", { textAnchor: "middle", fill: "hsl(var(--paper))" })}
    {text(160, 133, "record", { textAnchor: "middle", fill: "hsl(var(--paper))" })}
    {TOOLS_AT.filter((t) => t[2] !== "Email").map(([x, y, t]) => <g key={t}><rect x={x - 42} y={y - 18} width="84" height="36" rx="18" fill={surface} stroke={ink} strokeWidth="1.5" />{text(x, y + 5, t, { textAnchor: "middle" })}</g>)}
  </Art>
);

const Paper = () => (
  <Art label="A paper form filled in by hand on a clipboard">
    <g transform="rotate(-4 160 120)">
      <rect x="78" y="18" width="164" height="206" rx="6" {...L} style={{ fill: surface }} />
      <rect x="130" y="10" width="60" height="18" rx="4" fill={ink} />
      {["Name", "Site", "Time in", "Signed"].map((t, i) => <g key={t}>{text(94, 62 + i * 40, t, { fontSize: 12 })}<path d={`M144 ${64 + i * 40} H226`} {...L} strokeWidth={1} /></g>)}
      <path d="M148 58 c8 -14 12 8 20 -4 s10 6 22 -2 M148 98 c10 -10 16 6 28 -4 s12 4 20 0 M150 138 c4 -12 10 4 16 -6 s10 6 14 -2 M146 180 c14 -26 18 14 30 -8 s16 12 38 -8" {...L} stroke={sage} strokeWidth={2} />
    </g>
  </Art>
);
const Phone = () => (
  <Art label="The same form on a phone, saved and searchable">
    <rect x="98" y="8" width="124" height="224" rx="20" fill={ink} />
    <rect x="105" y="15" width="110" height="210" rx="14" fill={surface} />
    {[["Name", "R. Kumar"], ["Site", "North gate"], ["Time in", "06:58"]].map(([k, v], i) => (
      <g key={k}>
        {text(116, 44 + i * 44, k, { fontSize: 11, fill: "hsl(var(--graphite))" })}
        {text(116, 61 + i * 44, v)}
        <path d={`M116 ${70 + i * 44} H204`} stroke="hsl(var(--line))" />
      </g>
    ))}
    <rect x="116" y="176" width="88" height="32" rx="16" fill={signal} />
    {text(160, 197, "Saved", { textAnchor: "middle", fill: "hsl(var(--signal-ink))" })}
  </Art>
);

const Maybe = () => (
  <Art label="A pile of unanswered questions">
    {[[96, 52, -8, "New CRM?"], [226, 66, 6, "Hire someone?"], [88, 128, 5, "Use AI?"], [212, 142, -5, "Build an app?"], [140, 200, 2, "Do nothing?"]].map(([x, y, r, t], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
        <rect x="-58" y="-20" width="116" height="40" {...L} style={{ fill: surface }} />
        {text(0, 5, String(t), { textAnchor: "middle" })}
      </g>
    ))}
  </Art>
);
const Plan = () => (
  <Art label="A short plan: do first, do next, leave alone">
    {[["First", "Fix billing", signal], ["Next", "Customer app", tint], ["Leave", "New CRM", surface]].map(([k, v, c], i) => (
      <g key={k}>
        <rect x="30" y={28 + i * 66} width={260 - i * 36} height="52" rx="8" fill={c} stroke={ink} strokeWidth="1.5" />
        {text(46, 59 + i * 66, k, { fontWeight: 600, fill: i ? ink : "hsl(var(--signal-ink))" })}
        {text(104, 59 + i * 66, v, { fill: i ? ink : "hsl(var(--signal-ink))" })}
      </g>
    ))}
  </Art>
);

const TANGLES = [
  { key: "spreadsheets", title: "Everything lives in spreadsheets", fix: "One app, built around how your team already works.", service: "Custom software", before: <Sheets />, after: <App /> },
  { key: "documents", title: "Someone retypes documents all day", fix: "AI reads each one and fills in the fields. A person checks it.", service: "AI deployment", before: <Pdf />, after: <Fields /> },
  { key: "connections", title: "Our tools don't talk to each other", fix: "Connect them, so anything entered once shows up everywhere.", service: "Integration", before: <Islands />, after: <Hub /> },
  { key: "paper", title: "We still run on paper", fix: "Forms on a phone, saved the moment they're filled in.", service: "Digital transformation", before: <Paper />, after: <Phone /> },
  { key: "unsure", title: "We don't know where to start", fix: "Plain advice on what to build, what to buy and what to leave.", service: "IT and AI consulting", before: <Maybe />, after: <Plan /> },
];

const Panel = ({ t }: { t: (typeof TANGLES)[number] }) => (
  <div>
    <div className="grid grid-cols-2 overflow-hidden rounded-[1.5rem]">
      <figure className="rounded-l-[1.5rem] border border-r-0 border-ink/20 p-3 sm:p-5">
        <figcaption className="text-[15px] text-graphite">Now</figcaption>
        <div className="mt-2">{t.before}</div>
      </figure>
      <figure className="bg-mint/45 p-3 sm:p-5">
        <figcaption className="text-[15px] text-ink">Untangled</figcaption>
        <div className="mt-2">{t.after}</div>
      </figure>
    </div>
    <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="max-w-md leading-snug text-ink">
        <span className="font-medium">{t.service}.</span> {t.fix}
      </p>
      <Link to={orderLink("custom", `&about=${t.key}`)} className="btn-ink shrink-0 self-start">
        Fix this one
      </Link>
    </div>
  </div>
);

export const TanglePicker = () => {
  const [pick, setPick] = useState(0);
  return (
    <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-x-14 lg:mt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <ul className="border-b border-ink/20">
        {TANGLES.map((t, i) => {
          const on = i === pick;
          return (
            <li key={t.key} className="border-t border-ink/20">
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setPick(i)}
                className={`flex w-full items-center gap-4 py-4 text-left text-[1.35rem] leading-tight tracking-tight transition-colors md:py-5 md:text-[1.6rem] ${on ? "text-ink" : "text-graphite hover:text-ink"}`}
              >
                <span className={`h-3 w-3 shrink-0 rounded-full transition-colors ${on ? "bg-signal ring-2 ring-ink" : "ring-2 ring-ink/30"}`} />
                {t.title}
              </button>
              {on && (
                <div className="pb-7 lg:hidden">
                  <Panel t={t} />
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <div className="hidden lg:block" aria-live="polite">
        <Panel t={TANGLES[pick]} />
      </div>
      <p className="mt-6 text-graphite lg:col-span-2 lg:mt-9">Most projects take 7 to 17 weeks. You get a clear quote before any work starts.</p>
    </div>
  );
};
