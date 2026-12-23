import { useEffect, useRef } from "react";

/** Runs `onSeen` once, the first time the element is properly on screen. Skipped for reduced motion. */
export const useSeenOnce = <T extends Element>(onSeen: () => void, threshold = 0.45) => {
  const ref = useRef<T>(null);
  const run = useRef(onSeen);
  run.current = onSeen;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        run.current();
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return ref;
};
