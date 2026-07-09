import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/config";
import {
  getAllServiceSlugs,
  getServiceBySlug,
  getServicesByCategory,
  getPopularServices,
} from "@/lib/content";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBanner } from "@/components/shared";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import type { Service } from "@/types";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Pre-render every service page at build time. */
export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return createMetadata({ title: "Service not found", path: `/services/${slug}`, noIndex: true });
  }

  return createMetadata({
    title: service.title,
    path: `/services/${service.slug}`,
    description: service.description,
  });
}

/** Build a small set of related services for cross-sell. */
function getRelated(service: Service): readonly Service[] {
  const sameCategory = getServicesByCategory(service.category).filter(
    (s) => s.slug !== service.slug,
  );
  const pool =
    sameCategory.length >= 3
      ? sameCategory
      : [
          ...sameCategory,
          ...getPopularServices().filter(
            (s) => s.slug !== service.slug && s.category !== service.category,
          ),
        ];
  return pool.slice(0, 3);
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  const related = getRelated(service);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />

      <ServiceDetail service={service} related={related} />

      <CtaBanner
        eyebrow={service.title}
        title={`Ready to get started with ${service.title}?`}
        description="Book a free consultation and we'll handle everything — accurately, transparently and on time."
      />
    </>
  );
}
