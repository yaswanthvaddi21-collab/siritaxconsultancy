import { ArrowRight, HelpCircle } from "lucide-react";
import { faqs } from "@/lib/content";
import { Button, Reveal, Section, SectionHeading } from "@/components/ui";
import { FaqAccordion } from "@/components/shared";

/** Home-page FAQ preview (first handful of questions). */
export function FaqPreview() {
  const preview = faqs.slice(0, 5);

  return (
    <Section id="faq" aria-label="Frequently asked questions" size="wide">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            eyebrowIcon={<HelpCircle size={13} aria-hidden />}
            title="Questions, answered"
            description="Everything you need to know before getting started. Can't find your answer? We're a message away."
          />
          <Reveal delay={0.1} className="mt-8">
            <Button
              href="/faq"
              variant="outline"
              trailingIcon={<ArrowRight size={16} aria-hidden />}
            >
              View all FAQs
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <FaqAccordion items={preview} idPrefix="home-faq" />
        </Reveal>
      </div>
    </Section>
  );
}
