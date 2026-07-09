import { Workflow } from "lucide-react";
import { processSteps } from "@/lib/content";
import { Card, Icon, Section, SectionHeading, StaggerContainer, StaggerItem } from "@/components/ui";

/** The 4-step "how we work" journey. */
export function ProcessSection() {
  return (
    <Section id="process" aria-label="How we work" size="wide">
      <SectionHeading
        eyebrow="How it works"
        eyebrowIcon={<Workflow size={13} aria-hidden />}
        title={
          <>
            From first call to fully compliant,{" "}
            <span className="text-gradient-royal">in four steps</span>
          </>
        }
        description="A simple, transparent process designed to get you compliant with minimal effort on your side."
      />

      <StaggerContainer className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step) => (
          <StaggerItem key={step.step} className="h-full">
            <Card highlight className="relative h-full p-6 sm:p-7">
              <span className="absolute right-6 top-6 text-5xl font-semibold text-white/5">
                {String(step.step).padStart(2, "0")}
              </span>
              <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-royal-500/10 text-royal-200">
                <Icon name={step.icon} size={22} />
              </span>
              <h3 className="text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                {step.description}
              </p>
            </Card>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
