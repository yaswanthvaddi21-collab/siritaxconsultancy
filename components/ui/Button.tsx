import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-300 ease-out-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-royal-500 text-white shadow-glow-sm hover:bg-royal-400 hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "glass text-foreground hover:bg-white/[0.08] hover:-translate-y-0.5 active:translate-y-0",
  outline:
    "border border-white/15 text-foreground hover:border-royal-400/60 hover:bg-royal-500/10 hover:-translate-y-0.5 active:translate-y-0",
  ghost: "text-foreground-muted hover:text-white hover:bg-white/5",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm sm:text-base",
  lg: "h-14 px-8 text-base",
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  fullWidth?: boolean;
}

type ButtonAsButton = CommonProps & {
  href?: never;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  "aria-label"?: string;
  form?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
  /** Opt into a native anchor (external links open in a new tab). */
  external?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  "aria-label"?: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/** Type guard discriminating the link variant from the button variant. */
function isLink(props: ButtonProps): props is ButtonAsLink {
  return typeof props.href === "string";
}

/**
 * Polymorphic button: renders a Next.js `<Link>` when `href` is provided,
 * otherwise a native `<button>`. Server-component friendly (no hooks) and
 * forwards only known, safe props to the underlying element.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    leadingIcon,
    trailingIcon,
    fullWidth,
  } = props;

  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  );

  const content = (
    <>
      {leadingIcon}
      {children}
      {trailingIcon}
    </>
  );

  if (isLink(props)) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={props["aria-label"]}
          onClick={props.onClick}
          className={classes}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        href={props.href}
        aria-label={props["aria-label"]}
        onClick={props.onClick}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props["aria-label"]}
      form={props.form}
      className={classes}
    >
      {content}
    </button>
  );
}
