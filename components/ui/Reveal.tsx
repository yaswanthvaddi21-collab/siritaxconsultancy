"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { easeOutExpo, staggerContainer, staggerItem, viewportOnce } from "@/lib/motion/variants";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Vertical offset the element rises from. */
  y?: number;
  /** Delay before the entrance, in seconds. */
  delay?: number;
  /** Entrance duration, in seconds. */
  duration?: number;
  /** Re-trigger every time it enters the viewport. */
  repeat?: boolean;
}

/**
 * Scroll-triggered fade-and-rise wrapper. Motion is disabled automatically for
 * users who prefer reduced motion (via the app-level MotionConfig).
 */
export function Reveal({
  children,
  className,
  y = 24,
  delay = 0,
  duration = 0.6,
  repeat = false,
}: RevealProps) {
  const variants: Variants = {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: easeOutExpo, delay },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ ...viewportOnce, once: !repeat }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
}

/** Container that reveals its {@link StaggerItem} children in sequence. */
export function StaggerContainer({ children, className }: StaggerProps) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </motion.div>
  );
}

/** A single item within a {@link StaggerContainer}. */
export function StaggerItem({ children, className }: StaggerProps) {
  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  );
}
