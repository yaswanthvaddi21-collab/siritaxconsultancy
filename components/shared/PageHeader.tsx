import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Badge, Container, GlowOrbs, Reveal } from "@/components/ui";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow?: string;
  eyebrowIcon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: readonly Crumb[];
  children?: ReactNode;
}

/** Consistent hero band for interior pages (title + breadcrumb + intro). */
export function PageHeader({
  eyebrow,
  eyebrowIcon,
  title,
  description,
  breadcrumbs,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/5 pb-14 pt-12 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20">
      <GlowOrbs />
      <Container size="wide">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-foreground-subtle">
              {breadcrumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                  {index > 0 ? (
                    <ChevronRight size={14} className="text-white/20" aria-hidden />
                  ) : null}
                  {crumb.href ? (
                    <Link href={crumb.href} className="transition-colors hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-foreground-muted">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="max-w-3xl">
          {eyebrow ? (
            <Reveal className="mb-5">
              <Badge tone="royal" icon={eyebrowIcon}>
                {eyebrow}
              </Badge>
            </Reveal>
          ) : null}

          <Reveal delay={0.05}>
            <h1 className="text-display-xl text-white">{title}</h1>
          </Reveal>

          {description ? (
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg">
                {description}
              </p>
            </Reveal>
          ) : null}

          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}
