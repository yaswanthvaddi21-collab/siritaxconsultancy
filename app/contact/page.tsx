import type { Metadata } from "next";
import { MessageSquare } from "lucide-react";
import { createMetadata } from "@/lib/config";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/shared";
import { Container } from "@/components/ui";
import { ContactForm, ContactInfo, MapEmbed } from "@/components/contact";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  path: "/contact",
  description:
    "Get in touch with Siri Tax Consultancy in Srikakulam, Andhra Pradesh. Book a free consultation for GST, income tax, registration and compliance services.",
});

/** Contact page — lead capture form, business details and map. */
export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <PageHeader
        eyebrow="Contact"
        eyebrowIcon={<MessageSquare size={13} aria-hidden />}
        title="Let's talk about your business"
        description="Book a free, no-obligation consultation. Fill in the form and we'll get back to you within a couple of hours during business hours — or reach us directly by phone or WhatsApp."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <Container size="wide" className="py-16 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-8">
          <ContactForm />
          <ContactInfo />
        </div>

        <div className="mt-6">
          <MapEmbed />
        </div>
      </Container>
    </>
  );
}
