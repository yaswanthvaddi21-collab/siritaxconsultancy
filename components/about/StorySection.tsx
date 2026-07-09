import { BookOpen } from "lucide-react";
import { aboutContent } from "@/lib/content";
import { Reveal, Section, SectionHeading } from "@/components/ui";

/** The company narrative / origin story. */
export function StorySection() {
  return (
    <Section aria-label="Our story" size="wide">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="Our story"
            eyebrowIcon={<BookOpen size={13} aria-hidden />}
            title="Built to make compliance human"
          />
        </div>

        <div className="flex flex-col gap-5">
          {aboutContent.story.map((paragraph, index) => (
            <Reveal key={index} delay={index * 0.05}>
              <p className="text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
