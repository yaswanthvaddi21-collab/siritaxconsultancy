import { ArrowRight, LayoutGrid } from "lucide-react";
import { getPopularServices, services } from "@/lib/content";
import { Button, Section, SectionHeading, StaggerContainer, StaggerItem } from "@/components/ui";
import { ServiceCard } from "@/components/services/ServiceCard";

/** Home-page preview of the most popular services. */
export function ServicesPreview() {
  const featured = getPopularServices().slice(0, 6);
  const preview = featured.length >= 6 ? featured : services.slice(0, 6);

  return (
    <Section id="services" aria-label="Popular services" size="wide">
      <SectionHeading
        eyebrow="What we do"
        eyebrowIcon={<LayoutGrid size={13} aria-hidden />}
        title={
          <>
            Every filing and registration,{" "}
            <span className="text-gradient-royal">expertly handled</span>
          </>
        }
        description="A full suite of tax, registration and compliance services — delivered by specialists who make the complex feel effortless."
      />

      <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {preview.map((service) => (
          <StaggerItem key={service.slug} className="h-full">
            <ServiceCard service={service} />
          </StaggerItem>
        ))}
      </StaggerContainer>

      <div className="mt-12 flex justify-center">
        <Button
          href="/services"
          variant="secondary"
          size="lg"
          trailingIcon={<ArrowRight size={18} aria-hidden />}
        >
          View all 22 services
        </Button>
      </div>
    </Section>
  );
}
