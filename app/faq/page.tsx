import type { Metadata } from "next";
import { HelpCircle } from "lucide-react";
import { createMetadata } from "@/lib/config";
import { faqCategories, faqs } from "@/lib/content";
import { breadcrumbSchema, faqSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader, CtaBanner, FaqAccordion } from "@/components/shared";
import { Container } from "@/components/ui";

export const metadata: Metadata = createMetadata({
  title: "FAQ",
  path: "/faq",
  description:
    "Answers to common questions about GST, income tax, registrations, pricing and compliance services from Siri Tax Consultancy in Srikakulam.",
});

/** Frequently-asked questions, grouped by category. */
export default function FaqPage() {
  const grouped = faqCategories
    .map((category) => ({
      category,
      items: faqs.filter((faq) => faq.category === category),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />

      <PageHeader
        eyebrow="FAQ"
        eyebrowIcon={<HelpCircle size={13} aria-hidden />}
        title="Frequently asked questions"
        description="Everything you need to know about working with us. Can't find an answer? Our team is always happy to help."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />

      <Container size="default" className="py-16 sm:py-20">
        <div className="flex flex-col gap-12">
          {grouped.map((group) => (
            <div key={group.category}>
              <h2 className="mb-5 text-xl font-semibold text-white">{group.category}</h2>
              <FaqAccordion
                items={group.items}
                idPrefix={`faq-${group.category.toLowerCase().replace(/\s+/g, "-")}`}
              />
            </div>
          ))}
        </div>
      </Container>

      <CtaBanner
        eyebrow="Didn't find your answer?"
        title="We're just a message away"
        description="Reach out with any question — big or small. We'll get back to you within a couple of hours during business hours."
      />
    </>
  );
}
