"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";

interface UseCountUpOptions {
  /** Target value to count to. */
  readonly to: number;
  /** Whether the animation should start (e.g. when in view). */
  readonly start: boolean;
  /** Duration in seconds. */
  readonly duration?: number;
}

/**
 * Animates a number from 0 to `to` when `start` becomes true.
 * Honours reduced-motion by jumping straight to the target value.
 */
export function useCountUp({ to, start, duration = 1.6 }: UseCountUpOptions): number {
  const [value, setValue] = useState(0);
  const hasRun = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!start || hasRun.current) return;
    hasRun.current = true;

    if (prefersReducedMotion) {
      setValue(to);
      return;
    }

    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [start, to, duration, prefersReducedMotion]);

  return value;
}
