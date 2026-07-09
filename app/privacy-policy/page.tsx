import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { createMetadata } from "@/lib/config";
import { legalUpdated, privacyPolicy } from "@/lib/content/legal";
import { PageHeader, LegalSections } from "@/components/shared";
import { Container } from "@/components/ui";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  path: "/privacy-policy",
  description:
    "How Siri Tax Consultancy collects, uses and protects your personal and financial information.",
});

/** Privacy Policy page. */
export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        eyebrowIcon={<ShieldCheck size={13} aria-hidden />}
        title="Privacy Policy"
        description={`Last updated ${legalUpdated}. Your privacy matters to us — here's exactly how we handle your information.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <Container size="narrow" className="py-16 sm:py-20">
        <LegalSections sections={privacyPolicy} />
      </Container>
    </>
  );
}
