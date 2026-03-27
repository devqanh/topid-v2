import { useState, useEffect, useRef } from "react";

export function useCountUp(end: number, duration = 1800, trigger = false, loop = false) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!trigger) return;
    if (!loop && started.current) return;
    started.current = true;

    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout>;
    let rafId: number;

    const run = () => {
      if (cancelled) return;
      const startTime = performance.now();
      const tick = (now: number) => {
        if (cancelled) return;
        const elapsed = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        setCount(Math.floor(eased * end));
        if (elapsed < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setCount(end);
          if (loop) {
            timeoutId = setTimeout(() => {
              if (!cancelled) {
                setCount(0);
                timeoutId = setTimeout(run, 400);
              }
            }, 2800);
          }
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    run();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
    };
  }, [trigger, end, duration, loop]);

  return count;
}
