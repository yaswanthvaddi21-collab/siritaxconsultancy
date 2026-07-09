import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

interface IconProps {
  /** Registry name of the icon (see `lib/icons`). */
  name: string;
  className?: string;
  /** Pixel size; defaults to inheriting via `1em` when omitted. */
  size?: number;
  strokeWidth?: number;
  "aria-hidden"?: boolean;
  "aria-label"?: string;
}

/** Resolves a named icon from the registry and renders it. */
export function Icon({
  name,
  className,
  size,
  strokeWidth = 1.75,
  "aria-hidden": ariaHidden = true,
  "aria-label": ariaLabel,
}: IconProps) {
  const LucideIcon = getIcon(name);
  return (
    <LucideIcon
      className={cn("shrink-0", className)}
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden={ariaLabel ? undefined : ariaHidden}
      aria-label={ariaLabel}
      role={ariaLabel ? "img" : undefined}
    />
  );
}
