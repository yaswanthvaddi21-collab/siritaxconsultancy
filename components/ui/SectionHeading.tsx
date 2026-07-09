import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "./Badge";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  /** Small eyebrow label above the title. */
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Alignment of the heading block. */
  align?: "left" | "center";
  className?: string;
  /** Heading level for correct document outline (defaults to h2). */
  as?: "h1" | "h2" | "h3";
  eyebrowIcon?: ReactNode;
}

/** Consistent, animated section header (eyebrow + title + description). */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  as: Heading = "h2",
  eyebrowIcon,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal>
          <Badge tone="royal" icon={eyebrowIcon}>
            {eyebrow}
          </Badge>
        </Reveal>
      ) : null}

      <Reveal delay={0.05}>
        <Heading
          className={cn(
            "text-display-lg text-white",
            align === "center" ? "mx-auto max-w-3xl" : "max-w-2xl",
          )}
        >
          {title}
        </Heading>
      </Reveal>

      {description ? (
        <Reveal delay={0.1}>
          <p
            className={cn(
              "text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg",
              align === "center" ? "mx-auto max-w-2xl" : "max-w-xl",
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
