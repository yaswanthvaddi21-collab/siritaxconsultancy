import type { Metadata } from "next";
import { Calculator } from "lucide-react";
import { createMetadata } from "@/lib/config";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader, CtaBanner } from "@/components/shared";
import { Card, Section } from "@/components/ui";
import { GstCalculator } from "@/components/gst/GstCalculator";

export const metadata: Metadata = createMetadata({
  title: "GST Calculator",
  path: "/gst-calculator",
  description:
    "Free online GST calculator for India. Instantly add or remove GST at 5%, 12%, 18% or 28% with a clear CGST, SGST and IGST breakdown.",
});

const rateGuide = [
  { rate: "5%", use: "Essential goods, transport, small restaurants" },
  { rate: "12%", use: "Processed foods, business-class travel, apparel" },
  { rate: "18%", use: "Most goods & services, IT, professional fees" },
  { rate: "28%", use: "Luxury items, automobiles, aerated drinks" },
];

/** GST Calculator page. */
export default function GstCalculatorPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "GST Calculator", path: "/gst-calculator" },
        ])}
      />

      <PageHeader
        eyebrow="Free tool"
        eyebrowIcon={<Calculator size={13} aria-hidden />}
        title="GST Calculator"
        description="Add or remove GST in seconds, with an accurate CGST / SGST / IGST breakdown. No sign-up required."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "GST Calculator" }]}
      />

      <Section size="wide" aria-label="GST calculator">
        <GstCalculator />
      </Section>

      <Section spacing="compact" size="wide" aria-label="GST rate guide">
        <h2 className="text-2xl font-semibold text-white">Understanding GST rates</h2>
        <p className="mt-2 max-w-2xl text-sm text-foreground-muted">
          India applies GST across a few standard slabs. Here&apos;s a quick guide
          to which rate typically applies — reach out if you&apos;re unsure which
          applies to your product or service.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rateGuide.map((item) => (
            <Card key={item.rate} highlight className="p-6">
              <p className="text-3xl font-semibold text-gradient-royal">{item.rate}</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{item.use}</p>
            </Card>
          ))}
        </div>
      </Section>

      <CtaBanner
        eyebrow="GST made simple"
        title="Need help with GST registration or filing?"
        description="From registration to monthly returns and reconciliation, our team keeps your GST spotless. Book a free consultation today."
      />
    </>
  );
}
