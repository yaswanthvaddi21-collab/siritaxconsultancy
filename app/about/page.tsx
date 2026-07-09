import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import { createMetadata } from "@/lib/config";
import { aboutContent } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader, CtaBanner } from "@/components/shared";
import {
  AchievementsSection,
  FounderSection,
  MissionVision,
  StorySection,
  ValuesSection,
} from "@/components/about";

export const metadata: Metadata = createMetadata({
  title: "About Us",
  path: "/about",
  description:
    "Meet Siri Tax Consultancy — a modern tax and compliance firm in Srikakulam, Andhra Pradesh, built to make GST, income tax and registrations effortless for businesses and individuals.",
});

/** About page — company story, mission, values, leadership and milestones. */
export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <PageHeader
        eyebrow="About Siri Tax"
        eyebrowIcon={<Building2 size={13} aria-hidden />}
        title="A modern tax partner for a growing region"
        description={aboutContent.intro}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <AchievementsSection />
      <StorySection />
      <MissionVision />
      <ValuesSection />
      <FounderSection />
      <CtaBanner
        eyebrow="Work with us"
        title="Let's build your compliance on solid ground"
        description="Whether you're just starting out or scaling up, we're the long-term partner behind your numbers. Reach out for a free consultation."
      />
    </>
  );
}
