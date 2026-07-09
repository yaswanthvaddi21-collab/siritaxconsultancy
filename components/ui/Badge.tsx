import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "royal" | "accent" | "neutral" | "success";

interface BadgeProps {
  children: ReactNode;
  className?: string;
  tone?: BadgeTone;
  /** Optional leading dot / icon node. */
  icon?: ReactNode;
}

const tones: Record<BadgeTone, string> = {
  royal: "border-royal-400/30 bg-royal-500/10 text-royal-200",
  accent: "border-accent-500/30 bg-accent-500/10 text-accent-400",
  neutral: "border-white/10 bg-white/5 text-foreground-muted",
  success: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
};

/** Small pill label used for eyebrows, tags and status chips. */
export function Badge({ children, className, tone = "royal", icon }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide backdrop-blur-sm",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
