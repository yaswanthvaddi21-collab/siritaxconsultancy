"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * App-wide motion configuration. `reducedMotion="user"` makes every Framer
 * Motion animation automatically respect the visitor's OS-level
 * "reduce motion" preference — accessibility handled once, globally.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.6 }}>
      {children}
    </MotionConfig>
  );
}
