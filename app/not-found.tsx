import Link from "next/link";
import { ArrowLeft, Compass, Home } from "lucide-react";
import { mainNav } from "@/lib/config";
import { Button, Container, GlowOrbs } from "@/components/ui";

/** Custom 404 page. */
export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden py-20">
      <GlowOrbs />
      <Container size="narrow" className="text-center">
        <p className="text-[7rem] font-semibold leading-none text-gradient sm:text-[9rem]">
          404
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
          This page took an unplanned deduction
        </h1>
        <p className="mx-auto mt-4 max-w-md text-pretty text-foreground-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s
          get you back on track.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" leadingIcon={<Home size={18} aria-hidden />}>
            Back to home
          </Button>
          <Button
            href="/services"
            variant="outline"
            leadingIcon={<Compass size={18} aria-hidden />}
          >
            Browse services
          </Button>
        </div>

        <nav aria-label="Helpful links" className="mt-12">
          <p className="mb-4 flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-foreground-subtle">
            <ArrowLeft size={13} aria-hidden />
            Popular pages
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-sm text-foreground-muted transition-colors hover:border-royal-400/40 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
