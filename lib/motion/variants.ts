/**
 * Reusable Framer Motion variants & transitions.
 *
 * Centralising motion here keeps animation language consistent across the site
 * and makes it trivial to tune globally. Reduced-motion is honoured app-wide via
 * `<MotionConfig reducedMotion="user">` in the providers, so these can stay
 * expressive without harming accessibility.
 */

import type { Transition, Variants } from "framer-motion";

/** Smooth, premium easing curve (matches Tailwind `ease-out-expo`). */
export const easeOutExpo: Transition["ease"] = [0.16, 1, 0.3, 1];

export const baseTransition: Transition = {
  duration: 0.6,
  ease: easeOutExpo,
};

/** Fade + rise, the workhorse entrance for most blocks. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: baseTransition,
  },
};

/** Softer fade + rise for finer elements. */
export const fadeUpSm: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOutExpo },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7, ease: easeOutExpo } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: baseTransition,
  },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0, transition: baseTransition },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: baseTransition },
};

/**
 * Container that staggers its children's entrance.
 * Pair with {@link staggerItem} on each child.
 */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerItem: Variants = fadeUp;

/** Sensible defaults for `whileInView` reveals. */
export const viewportOnce = { once: true, amount: 0.2 } as const;
