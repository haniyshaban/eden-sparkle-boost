import type { CSSProperties, ReactNode } from "react";

/*
 * A small kit for drawing solid objects in SVG, seen from one corner.
 * x runs down to the right, y runs down to the left, z runs up.
 * Every shape carries two sets of colours: "on" and a pale "off", switched by the class `iso-off` on a parent.
 */

export type Point = [number, number];
const C = 0.866;
export const iso = (x: number, y: number, z = 0): Point => [(x - y) * C, (x + y) * 0.5 - z];
const list = (pts: Point[]) => pts.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");
export const line = (pts: Point[]) => pts.map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)} ${b.toFixed(1)}`).join("");

export type Tone = "white" | "ink" | "deep" | "sage" | "mint" | "signal" | "tint";
const BASE: Record<Tone, string> = {
  white: "hsl(var(--surface))",
  ink: "hsl(var(--ink-raised))",
  deep: "hsl(var(--deep-raised))",
  sage: "hsl(var(--sage))",
  mint: "hsl(var(--mint))",
  signal: "hsl(var(--signal))",
  tint: "hsl(var(--tint))",
};
const shade = (c: string, dark: number) => `color-mix(in srgb, ${c} ${100 - dark}%, hsl(var(--ink)))`;
const OFF = ["hsl(var(--surface))", "hsl(var(--line))", shade("hsl(var(--line))", 14)];

/** side: 0 top, 1 facing left, 2 facing right */
export const paint = (tone: Tone, side: 0 | 1 | 2): CSSProperties =>
  ({ "--on": side ? shade(BASE[tone], tone === "white" ? [0, 10, 20][side] : [0, 16, 32][side]) : BASE[tone], "--off": OFF[side] }) as CSSProperties;

export const Face = ({ pts, tone, side = 0 }: { pts: Point[]; tone: Tone; side?: 0 | 1 | 2 }) => <polygon className="iso-f" points={list(pts)} style={paint(tone, side)} />;

type BoxProps = { x?: number; y?: number; z?: number; w: number; d: number; h: number; tone: Tone };
/** A block. x and y are its centre, z its underside. */
export const Box = ({ x = 0, y = 0, z = 0, w, d, h, tone }: BoxProps) => {
  const [a, b, e, f] = [x - w / 2, x + w / 2, y - d / 2, y + d / 2];
  return (
    <>
      <Face tone={tone} side={1} pts={[iso(a, f, z + h), iso(b, f, z + h), iso(b, f, z), iso(a, f, z)]} />
      <Face tone={tone} side={2} pts={[iso(b, f, z + h), iso(b, e, z + h), iso(b, e, z), iso(b, f, z)]} />
      <Face tone={tone} pts={[iso(a, e, z + h), iso(b, e, z + h), iso(b, f, z + h), iso(a, f, z + h)]} />
    </>
  );
};

/** An upright drum */
export const Drum = ({ x = 0, y = 0, z = 0, r, h, tone }: { x?: number; y?: number; z?: number; r: number; h: number; tone: Tone }) => {
  const [cx, cy] = iso(x, y, z);
  const rx = r * 1.2247;
  const ry = r * 0.7071;
  return (
    <>
      <path className="iso-f" style={paint(tone, 1)} d={`M${cx - rx} ${cy - h}V${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${cy - h}Z`} />
      <path className="iso-f" style={paint(tone, 2)} d={`M${cx + rx * 0.25} ${cy - h}V${cy + ry * 0.968}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${cy - h}Z`} />
      <ellipse className="iso-f" style={paint(tone, 0)} cx={cx} cy={cy - h} rx={rx} ry={ry} />
    </>
  );
};

/** Flat artwork laid on a surface. `on`: the ground, or an upright side facing left or right. */
export const Flat = ({ x = 0, y = 0, z = 0, on = "top", children }: { x?: number; y?: number; z?: number; on?: "top" | "left" | "right"; children: ReactNode }) => {
  const [a, b] = iso(x, y, z);
  const m = { top: "0.866 0.5 -0.866 0.5", left: "0.866 0.5 0 1", right: "0.866 -0.5 0 1" }[on];
  return <g transform={`matrix(${m} ${a.toFixed(1)} ${b.toFixed(1)})`}>{children}</g>;
};

/** Artwork colour that also has an "off" version */
export const Ink = ({ d, tone = "ink", width = 0 }: { d: string; tone?: Tone; width?: number }) =>
  width ? (
    <path className="iso-s" d={d} fill="none" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" style={{ "--on": BASE[tone], "--off": shade("hsl(var(--line))", 35) } as CSSProperties} />
  ) : (
    <path className="iso-f" d={d} style={{ "--on": BASE[tone], "--off": shade("hsl(var(--line))", 20) } as CSSProperties} />
  );

export const rect = (x: number, y: number, w: number, h: number, r = 0) =>
  r ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z` : `M${x} ${y}h${w}v${h}h${-w}Z`;

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const ease = (v: number) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};
/** Progress of one part of a longer movement, eased */
export const part = (p: number, from: number, to: number) => ease((p - from) / (to - from));
