import { Sparkles } from "lucide-react";
import { features } from "@/lib/content";
import { Card, Icon, Section, SectionHeading, StaggerContainer, StaggerItem } from "@/components/ui";

/** The "why choose us" differentiator grid. */
export function WhyChooseUs() {
  return (
    <Section id="why-us" aria-label="Why choose Siri Tax Consultancy" size="wide">
      <SectionHeading
        eyebrow="Why Siri Tax"
        eyebrowIcon={<Sparkles size={13} aria-hidden />}
        title={
          <>
            A consultancy that feels like{" "}
            <span className="text-gradient-royal">a product</span>
          </>
        }
        description="We pair genuine tax expertise with clean processes and modern tooling — so compliance is fast, transparent and completely off your plate."
      />

      <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <StaggerItem key={feature.title} className="h-full">
            <Card highlight className="group h-full p-6 sm:p-7">
              <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-royal-500/20 to-royal-700/10 text-royal-200 transition-colors duration-500 group-hover:text-white">
                <Icon name={feature.icon} size={22} />
              </span>
              <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                {feature.description}
              </p>
            </Card>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
