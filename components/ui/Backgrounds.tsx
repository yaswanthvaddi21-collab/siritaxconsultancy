import { cn } from "@/lib/utils";

/**
 * Decorative, purely-presentational background layers. All are marked
 * aria-hidden and pointer-events-none so they never interfere with content
 * or assistive tech.
 */

/** Faint grid + top radial glow — the default page backdrop. */
export function GridBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      <div className="absolute inset-0 bg-grid-faint bg-grid [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" />
      <div className="absolute inset-0 bg-radial-royal" />
    </div>
  );
}

interface GlowOrbsProps {
  className?: string;
}

/** Soft, blurred colour orbs used behind hero and CTA sections. */
export function GlowOrbs({ className }: GlowOrbsProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-royal-600/25 blur-3xl animate-pulse-glow" />
      <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-accent-500/15 blur-3xl animate-pulse-glow [animation-delay:1.5s]" />
      <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-royal-500/15 blur-3xl animate-pulse-glow [animation-delay:2.5s]" />
    </div>
  );
}

/** Thin gradient divider used between dark sections. */
export function SectionDivider() {
  return (
    <div
      aria-hidden
      className="mx-auto h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-white/10 to-transparent"
    />
  );
}
