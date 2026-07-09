import type { Metadata } from "next";
import { LayoutGrid } from "lucide-react";
import { createMetadata } from "@/lib/config";
import { serviceCategories, services } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader, CtaBanner } from "@/components/shared";
import { Section } from "@/components/ui";
import { ServicesExplorer } from "@/components/services";

export const metadata: Metadata = createMetadata({
  title: "Services",
  path: "/services",
  description:
    "Explore all 22 tax, registration and compliance services from Siri Tax Consultancy — GST, income tax, TDS, company registration, MSME, FSSAI, trademark, accounting and more.",
});

/** Services index — filterable catalogue of every service. */
export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <PageHeader
        eyebrow="Services"
        eyebrowIcon={<LayoutGrid size={13} aria-hidden />}
        title="Everything your business needs to stay compliant"
        description="From your first registration to end-to-end monthly compliance — 22 expertly-delivered services, all under one roof."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <Section size="wide" aria-label="All services">
        <ServicesExplorer services={services} categories={serviceCategories} />
      </Section>

      <CtaBanner
        eyebrow="Not sure where to start?"
        title="Tell us your goal — we'll map the right services"
        description="One free consultation is all it takes. We'll recommend exactly what you need, with transparent pricing and no pressure."
      />
    </>
  );
}
