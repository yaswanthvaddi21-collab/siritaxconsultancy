import { BadgeCheck } from "lucide-react";
import { founder } from "@/lib/content";
import { Card, Container, Reveal } from "@/components/ui";

/** Founder / leadership profile. */
export function FounderSection() {
  return (
    <section aria-label="Leadership" className="py-16 sm:py-20">
      <Container size="wide">
        <Card highlight className="overflow-hidden">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            {/* Portrait / avatar block */}
            <Reveal className="flex flex-col items-center justify-center gap-6 rounded-3xl bg-gradient-to-br from-royal-600/20 via-ink-700/40 to-navy-900/40 p-8 text-center">
              <span className="grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-royal-500 to-royal-700 text-4xl font-semibold text-white shadow-glow">
                {founder.initials}
              </span>
              <div>
                <p className="text-xl font-semibold text-white">{founder.name}</p>
                <p className="mt-1 text-sm text-royal-200">{founder.role}</p>
              </div>
            </Reveal>

            {/* Bio + credentials */}
            <div className="flex flex-col justify-center gap-6">
              <div className="flex flex-col gap-4">
                {founder.bio.map((paragraph, index) => (
                  <Reveal key={index} delay={index * 0.05}>
                    <p className="text-pretty text-base leading-relaxed text-foreground-muted">
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {founder.credentials.map((credential) => (
                  <li
                    key={credential}
                    className="flex items-center gap-2.5 text-sm text-foreground-muted"
                  >
                    <BadgeCheck size={18} className="shrink-0 text-accent-400" aria-hidden />
                    {credential}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
