import { Compass, Target } from "lucide-react";
import { aboutContent } from "@/lib/content";
import { Card, Container, Reveal } from "@/components/ui";

const pillars = [
  {
    label: "Our mission",
    body: aboutContent.mission,
    Icon: Target,
    tone: "from-royal-500/20 to-royal-700/5",
  },
  {
    label: "Our vision",
    body: aboutContent.vision,
    Icon: Compass,
    tone: "from-accent-500/20 to-royal-600/5",
  },
];

/** Mission & vision statement cards. */
export function MissionVision() {
  return (
    <section aria-label="Mission and vision" className="py-16 sm:py-20">
      <Container size="wide">
        <div className="grid gap-5 md:grid-cols-2">
          {pillars.map(({ label, body, Icon, tone }, index) => (
            <Reveal key={label} delay={index * 0.08}>
              <Card highlight className="h-full p-8 sm:p-10">
                <span
                  className={`mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br ${tone} text-white`}
                >
                  <Icon size={26} aria-hidden />
                </span>
                <h2 className="text-xl font-semibold text-white">{label}</h2>
                <p className="mt-3 text-pretty text-base leading-relaxed text-foreground-muted">
                  {body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
