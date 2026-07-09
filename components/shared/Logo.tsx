import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Hide the wordmark, showing only the glyph. */
  compact?: boolean;
  /** Wrap in a link to home (default true). */
  asLink?: boolean;
}

/** The Siri Tax Consultancy brandmark — an SVG glyph + wordmark. */
export function Logo({ className, compact = false, asLink = true }: LogoProps) {
  const mark = (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-royal-500 to-royal-700 shadow-glow-sm">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5 text-white"
          aria-hidden
        >
          <path
            d="M6 4h9a4 4 0 0 1 0 8H9m0 0h4a4 4 0 0 1 0 8H6m3-8v8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/20" />
      </span>
      {!compact ? (
        <span className="flex flex-col leading-none">
          <span className="text-[0.95rem] font-semibold tracking-tight text-white">
            Siri Tax
          </span>
          <span className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-foreground-subtle">
            Consultancy
          </span>
        </span>
      ) : null}
    </span>
  );

  if (!asLink) return mark;

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500/80"
    >
      {mark}
    </Link>
  );
}
