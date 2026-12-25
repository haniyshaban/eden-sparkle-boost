import { useEffect, type RefObject } from "react";

/**
 * Calls `draw` with 0 to 1 as an element scrolls through the window, following the scroll softly.
 * "pin": from the moment its top reaches the top of the window until its bottom reaches the bottom.
 * "enter": from when it first shows until its middle is a little above the middle of the window.
 * People who ask for less motion get the finished picture straight away.
 */
export const useScrollProgress = (ref: RefObject<HTMLElement>, mode: "pin" | "enter", draw: (p: number) => void) => {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(1);
      return;
    }
    let now = -1;
    let frame = 0;
    const target = () => {
      const r = el.getBoundingClientRect();
      const h = window.innerHeight;
      const p = mode === "pin" ? -r.top / Math.max(1, r.height - h) : (h - r.top) / (h * 0.55 + r.height / 2);
      return Math.min(1, Math.max(0, p));
    };
    const step = () => {
      const to = target();
      now = now < 0 || Math.abs(to - now) < 0.0015 ? to : now + (to - now) * 0.16;
      draw(now);
      frame = now === to ? 0 : requestAnimationFrame(step);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    // Only listen while the drawing is on or near the screen
    const near = new IntersectionObserver(
      ([e]) => {
        window.removeEventListener("scroll", wake);
        if (e.isIntersecting) window.addEventListener("scroll", wake, { passive: true });
        wake();
      },
      { rootMargin: "20%" },
    );
    near.observe(el);
    window.addEventListener("resize", wake);
    return () => {
      near.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [ref, mode, draw]);
};
