import { ArrowRight, PhoneCall } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { Button, Container, GlowOrbs, Reveal } from "@/components/ui";

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

/**
 * Reusable, high-conversion call-to-action band. Shared across the home,
 * services and about pages so the primary lead action is always consistent.
 */
export function CtaBanner({
  eyebrow = "Ready when you are",
  title = "Let's make your compliance effortless",
  description = "Book a free, no-obligation consultation. Tell us what you need and we'll handle the rest — quickly, transparently and done right.",
}: CtaBannerProps) {
  return (
    <section aria-label="Get started" className="py-20 sm:py-24 lg:py-28">
      <Container size="wide">
        <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-gradient-to-br from-navy-800/80 via-ink-700/80 to-navy-900/80 px-6 py-14 text-center shadow-card sm:px-12 sm:py-20">
          <GlowOrbs />
          <div className="edge-highlight absolute inset-0 rounded-4xl" />

          <Reveal className="relative">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-royal-300">
              {eyebrow}
            </p>
            <h2 className="mx-auto max-w-2xl text-display-lg text-white">{title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg">
              {description}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href="/contact"
                size="lg"
                trailingIcon={<ArrowRight size={18} aria-hidden />}
              >
                Book a Free Consultation
              </Button>
              <Button
                href={siteConfig.contact.whatsappHref}
                external
                size="lg"
                variant="outline"
                leadingIcon={<PhoneCall size={18} aria-hidden />}
              >
                Chat on WhatsApp
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
