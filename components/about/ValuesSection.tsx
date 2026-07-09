import { Heart } from "lucide-react";
import { companyValues } from "@/lib/content";
import { Card, Icon, Section, SectionHeading, StaggerContainer, StaggerItem } from "@/components/ui";

/** The principles that guide the firm. */
export function ValuesSection() {
  return (
    <Section aria-label="Our values" size="wide">
      <SectionHeading
        eyebrow="What we stand for"
        eyebrowIcon={<Heart size={13} aria-hidden />}
        title={
          <>
            Values we{" "}
            <span className="text-gradient-royal">never compromise on</span>
          </>
        }
        description="The principles behind every recommendation, filing and conversation."
      />

      <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2">
        {companyValues.map((value) => (
          <StaggerItem key={value.title} className="h-full">
            <Card highlight className="flex h-full items-start gap-5 p-6 sm:p-7">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-royal-500/10 text-royal-200">
                <Icon name={value.icon} size={22} />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">{value.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">
                  {value.description}
                </p>
              </div>
            </Card>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
