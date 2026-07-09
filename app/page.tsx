import type { Metadata } from "next";
import { createMetadata } from "@/lib/config";
import { faqSchema } from "@/lib/seo/schema";
import { faqs } from "@/lib/content";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  FaqPreview,
  GstToolsPreview,
  Hero,
  ProcessSection,
  ServicesPreview,
  StatsSection,
  TestimonialsSection,
  TrustBar,
  WhyChooseUs,
} from "@/components/home";
import { CtaBanner } from "@/components/shared";

export const metadata: Metadata = createMetadata({
  path: "/",
  description:
    "Siri Tax Consultancy in Srikakulam, Andhra Pradesh — expert GST, income tax, company registration and compliance services. Fast, transparent and reliable. Book a free consultation.",
});

/** Home page — the primary lead-generation landing surface. */
export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs.slice(0, 5))} />
      <Hero />
      <TrustBar />
      <StatsSection />
      <ServicesPreview />
      <WhyChooseUs />
      <ProcessSection />
      <GstToolsPreview />
      <TestimonialsSection />
      <FaqPreview />
      <CtaBanner />
    </>
  );
}
