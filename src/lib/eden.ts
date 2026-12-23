/*
 * The Eden mark as maths.
 *
 * The logo is ten nested closed curves. Each one is a sum of four rotating circles, so the
 * whole mark fits in a few numbers. Mixing those numbers with random ones gives a tangle,
 * and moving from one set to the other untangles it.
 */

type Complex = [number, number];

const HARMONICS = [1, -2, 4, -5];
const OUTER: Complex[] = [[0.3804, -0.2507], [0.5104, -0.3356], [-0.0028, -0.0127], [0.0282, -0.0009]];
const INNER: Complex[] = [[0.466, -0.0365], [0.2979, -0.0217], [0.0058, 0.0067], [0.0125, -0.0003]];
const BEND: Complex[] = [[-0.0548, 0.0001], [0.0098, 0.0829], [0.0973, -0.0456], [0.1108, -0.053]];

export const STRANDS = 10;
const RANGE = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 7, -7];

/** Small repeatable random number generator, so the tangle looks the same on every visit */
const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const mark: Complex[][] = Array.from({ length: STRANDS }, (_, i) => {
  const s = 0.11 + (0.89 * i) / (STRANDS - 1);
  return RANGE.map((h) => {
    const k = HARMONICS.indexOf(h);
    if (k < 0) return [0, 0];
    const mix = (axis: 0 | 1) =>
      OUTER[k][axis] * (1 - s) + INNER[k][axis] * s + BEND[k][axis] * s * (1 - s);
    return [mix(0), mix(1)];
  });
});

const rand = random(11);
const tangle: Complex[][] = Array.from({ length: STRANDS }, () =>
  RANGE.map((h) => {
    const size = (0.31 / Math.pow(Math.abs(h), 0.76)) * (0.55 + rand() * 0.75);
    const angle = rand() * Math.PI * 2;
    return [Math.cos(angle) * size, Math.sin(angle) * size * 0.8];
  }),
);

const ease = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * t * (t * (t * 6 - 15) + 10);
};

const own = (strand: number, order: number) => ease(order * 1.45 - (strand / (STRANDS - 1)) * 0.45);

/**
 * Both shapes of every strand, worked out once. Moving between them is then only a blend
 * of two lists of points, which keeps the animation light on phones.
 */
export const makeStrands = (steps: number) => {
  const list = (strand: number, order: number) =>
    Float32Array.from({ length: (steps + 1) * 2 }, (_, i) => pointOn(strand, (i >> 1) / steps, order)[i & 1]);
  const shapes = Array.from({ length: STRANDS }, (_, i) => [list(i, 0), list(i, 1)]);
  return (strand: number, order: number, visit: (x: number, y: number, first: boolean) => void) => {
    const [from, to] = shapes[strand];
    const mix = own(strand, order);
    for (let i = 0; i < from.length; i += 2) {
      visit(from[i] + (to[i] - from[i]) * mix, from[i + 1] + (to[i + 1] - from[i + 1]) * mix, i === 0);
    }
  };
};

/** One point on a strand. `turn` is 0 to 1 around the loop, `order` is 0 (tangled) to 1 (the mark). */
export const pointOn = (strand: number, turn: number, order: number): Complex => {
  const mix = own(strand, order);
  const from = tangle[strand];
  const to = mark[strand];
  let x = 0;
  let y = 0;
  for (let k = 0; k < RANGE.length; k++) {
    const re = from[k][0] + (to[k][0] - from[k][0]) * mix;
    const im = from[k][1] + (to[k][1] - from[k][1]) * mix;
    const a = RANGE[k] * turn * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    x += re * c - im * s;
    y += re * s + im * c;
  }
  return [x, y];
};

/** The finished mark as SVG path data, for places that do not move */
export const markPath = (strand: number, steps = 90, order = 1) => {
  let d = "";
  for (let i = 0; i < steps; i++) {
    const [x, y] = pointOn(strand, i / steps, order);
    d += `${i ? "L" : "M"}${x.toFixed(3)} ${y.toFixed(3)}`;
  }
  return `${d}Z`;
};

/** A single thread that starts knotted on the left and runs straight by the right-hand side */
export const threadPath = (width: number, height: number, steps = 420) => {
  const r = random(5);
  const waves = Array.from({ length: 6 }, (_, i) => ({ f: 3 + i * 2.7, p: r() * 6.28, q: r() * 6.28 }));
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const loose = Math.pow(Math.max(0, 1 - t / 0.72), 1.5);
    let dx = 0;
    let dy = 0;
    waves.forEach((w, n) => {
      const size = 1 / (1 + n * 0.45);
      dx += Math.sin(t * w.f * 11 + w.p) * size;
      dy += Math.cos(t * w.f * 12 + w.q) * size;
    });
    const x = t * width + dx * loose * width * 0.035;
    const y = height / 2 + dy * loose * height * 0.2;
    d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
};
