import type { Metadata } from "next";
import { ScrollText } from "lucide-react";
import { createMetadata } from "@/lib/config";
import { legalUpdated, termsOfService } from "@/lib/content/legal";
import { PageHeader, LegalSections } from "@/components/shared";
import { Container } from "@/components/ui";

export const metadata: Metadata = createMetadata({
  title: "Terms of Service",
  path: "/terms",
  description:
    "The terms governing your use of the Siri Tax Consultancy website and services.",
});

/** Terms of Service page. */
export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        eyebrowIcon={<ScrollText size={13} aria-hidden />}
        title="Terms of Service"
        description={`Last updated ${legalUpdated}. Please read these terms carefully before using our website or services.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]}
      />

      <Container size="narrow" className="py-16 sm:py-20">
        <LegalSections sections={termsOfService} />
      </Container>
    </>
  );
}
