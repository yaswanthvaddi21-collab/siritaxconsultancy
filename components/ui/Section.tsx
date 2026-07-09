import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

interface SectionProps {
  children: ReactNode;
  className?: string;
  /** Optional id for in-page anchor navigation. */
  id?: string;
  /** Container width forwarded to the inner Container. */
  size?: "default" | "narrow" | "wide";
  /** Vertical padding rhythm. */
  spacing?: "default" | "compact" | "none";
  /** ARIA label for the section landmark. */
  "aria-label"?: string;
}

const spacingMap: Record<NonNullable<SectionProps["spacing"]>, string> = {
  default: "py-20 sm:py-24 lg:py-32",
  compact: "py-14 sm:py-16 lg:py-20",
  none: "",
};

/** A semantic <section> landmark with a centered Container inside. */
export function Section({
  children,
  className,
  id,
  size = "default",
  spacing = "default",
  "aria-label": ariaLabel,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn("relative", spacingMap[spacing], className)}
    >
      <Container size={size}>{children}</Container>
    </section>
  );
}
