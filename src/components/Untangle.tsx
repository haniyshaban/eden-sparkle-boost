import { useCallback, useEffect, useRef, type CSSProperties } from "react";
import { STRANDS, makeStrands } from "@/lib/eden";

/*
 * The hero drawing: ten strands that start as a knot and settle into the Eden mark.
 * One strand is yellow so you can follow it. It plays once, then the visitor has the slider.
 */

const STEPS = 320;
const HIGHLIGHT = 3;
const START = 0.04;

export const Untangle = () => {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const order = useRef(START);
  const playing = useRef(0);
  const walk = useRef<ReturnType<typeof makeStrands>>();
  const colours = useRef({ line: "", signal: "" });

  const draw = useCallback(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const w = el.clientWidth;
    const h = el.clientHeight;
    if (el.width !== Math.round(w * ratio) || el.height !== Math.round(h * ratio)) {
      el.width = Math.round(w * ratio);
      el.height = Math.round(h * ratio);
    }
    const p = order.current;
    const scale = Math.min(w / 2.12, h / 1.98);
    const cx = w * 0.5;
    const cy = h * 0.5 - scale * 0.18 * p; // the finished mark sits lower than the knot

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineJoin = "round";

    const strand = (i: number) => {
      ctx.beginPath();
      walk.current?.(i, p, (x, y, first) => {
        if (first) ctx.moveTo(cx + x * scale, cy + y * scale);
        else ctx.lineTo(cx + x * scale, cy + y * scale);
      });
    };
    ctx.strokeStyle = colours.current.line;
    ctx.lineWidth = 1.25;
    for (let i = 0; i < STRANDS; i++) {
      if (i === HIGHLIGHT) continue;
      strand(i);
      ctx.stroke();
    }
    strand(HIGHLIGHT);
    ctx.strokeStyle = colours.current.signal;
    ctx.lineWidth = 2.75;
    ctx.stroke();

    if (slider.current) {
      slider.current.value = String(Math.round(p * 100));
      slider.current.style.setProperty("--at", `${p * 100}%`);
    }
  }, []);

  useEffect(() => {
    walk.current ??= makeStrands(STEPS);
    const read = () => {
      const css = getComputedStyle(document.documentElement);
      colours.current = {
        line: `hsl(${css.getPropertyValue("--mint")} / 0.85)`,
        signal: `hsl(${css.getPropertyValue("--signal")})`,
      };
      draw();
    };
    read();

    const resize = new ResizeObserver(draw);
    if (box.current) resize.observe(box.current);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      order.current = 1;
      draw();
    } else {
      const wait = 900;
      const length = 3400;
      const begin = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - begin - wait) / length));
        order.current = START + (1 - START) * t;
        draw();
        playing.current = t < 1 ? requestAnimationFrame(tick) : 0;
      };
      playing.current = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(playing.current);
      resize.disconnect();
    };
  }, [draw]);

  const onSlide = (value: number) => {
    cancelAnimationFrame(playing.current);
    order.current = value / 100;
    draw();
  };

  return (
    <div>
      <div ref={box} className="relative h-[21rem] w-full sm:h-[27rem] lg:h-[min(66vh,38rem)]" aria-hidden="true">
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
      </div>

      <label className="mx-auto mt-2 grid max-w-md grid-cols-[auto_1fr_auto] items-center gap-4 text-sm text-on-deep/75">
        <span>Tangled</span>
        <input
          ref={slider}
          type="range"
          min={0}
          max={100}
          defaultValue={START * 100}
          onInput={(e) => onSlide(Number(e.currentTarget.value))}
          className="bead bead-deep"
          style={{ "--at": `${START * 100}%` } as CSSProperties}
          aria-label="Drag to untangle the drawing"
        />
        <span>Untangled</span>
      </label>
    </div>
  );
};
