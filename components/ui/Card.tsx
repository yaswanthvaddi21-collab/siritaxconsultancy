import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Adds hover elevation + glow (for interactive cards). */
  interactive?: boolean;
  /** Adds the hairline top-edge highlight. */
  highlight?: boolean;
}

/**
 * The base glassmorphism surface used across the site. Composable via
 * className; set `interactive` for hover states on clickable cards.
 */
export function Card({
  children,
  className,
  as: Tag = "div",
  interactive = false,
  highlight = false,
}: CardProps) {
  return (
    <Tag
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-card backdrop-blur-xl",
        highlight && "edge-highlight",
        interactive &&
          "transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-royal-400/40 hover:bg-white/[0.05] hover:shadow-card-hover",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
