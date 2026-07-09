import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { createMetadata } from "@/lib/config";
import { articles } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader, CtaBanner } from "@/components/shared";
import { Section, StaggerContainer, StaggerItem } from "@/components/ui";
import { ArticleCard } from "@/components/knowledge";

export const metadata: Metadata = createMetadata({
  title: "Knowledge Center",
  path: "/knowledge",
  description:
    "Practical, India-specific guides on GST, income tax, business registration and compliance from the experts at Siri Tax Consultancy.",
});

/** Knowledge center — article listing. */
export default function KnowledgePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Knowledge Center", path: "/knowledge" },
        ])}
      />

      <PageHeader
        eyebrow="Knowledge Center"
        eyebrowIcon={<BookOpen size={13} aria-hidden />}
        title="Guides to help you stay compliant and save more"
        description="Clear, practical articles on GST, income tax, registrations and compliance — written for Indian businesses, minus the jargon."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Knowledge Center" }]}
      />

      <Section size="wide" aria-label="Articles">
        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <StaggerItem key={article.slug} className="h-full">
              <ArticleCard article={article} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      <CtaBanner
        eyebrow="Still have questions?"
        title="Get advice tailored to your business"
        description="Articles are a great start — but nothing beats a conversation. Book a free consultation with our team."
      />
    </>
  );
}
