/**
 * Central type definitions for Siri Tax Consultancy.
 *
 * All shared domain types live here so components and content modules speak a
 * single, strongly-typed language. No `any`. No implicit shapes.
 */

import type { LucideIcon } from "lucide-react";

/** A key into the curated icon registry (`lib/icons`). */
export type IconName = string;

/** Primary navigation entry, optionally with a dropdown of children. */
export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
  readonly children?: readonly NavItem[];
}

/** Category buckets used to group and filter services. */
export type ServiceCategory =
  | "gst"
  | "income-tax"
  | "registration"
  | "compliance"
  | "identity"
  | "advisory";

/** A single, detailed service offering. */
export interface Service {
  /** URL-safe unique identifier, used for `/services/[slug]`. */
  readonly slug: string;
  readonly title: string;
  /** Short one-liner used on cards and previews. */
  readonly tagline: string;
  /** Longer marketing description used on the detail page. */
  readonly description: string;
  readonly category: ServiceCategory;
  readonly icon: IconName;
  /** Key selling points / included deliverables. */
  readonly highlights: readonly string[];
  /** Documents a client typically needs to provide. */
  readonly documents: readonly string[];
  /** Step-by-step delivery process for this service. */
  readonly process: readonly string[];
  /** Indicative starting price in INR (marketing only). */
  readonly startingPrice?: number;
  /** Typical turnaround, human readable e.g. "3–5 working days". */
  readonly turnaround?: string;
  /** Marks the service as popular for badges/sorting. */
  readonly popular?: boolean;
}

/** Human-friendly label for each service category. */
export interface ServiceCategoryMeta {
  readonly id: ServiceCategory;
  readonly label: string;
  readonly description: string;
  readonly icon: IconName;
}

/** A quantified proof-point (e.g. "500+ clients"). */
export interface Stat {
  readonly label: string;
  readonly value: number;
  readonly suffix?: string;
  readonly prefix?: string;
  readonly icon: IconName;
}

/** A reason-to-believe / differentiator card. */
export interface Feature {
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
}

/** A single step in the client onboarding / delivery process. */
export interface ProcessStep {
  readonly step: number;
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
}

/** A client testimonial. */
export interface Testimonial {
  readonly name: string;
  readonly role: string;
  readonly company?: string;
  readonly location: string;
  readonly quote: string;
  readonly rating: number;
  /** Initials used for the avatar fallback. */
  readonly initials: string;
}

/** A frequently-asked question. */
export interface FaqItem {
  readonly question: string;
  readonly answer: string;
  readonly category?: string;
}

/** A knowledge-center article (summary + body sections). */
export interface Article {
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly category: string;
  readonly readingTime: number;
  readonly publishedAt: string;
  readonly author: string;
  readonly icon: IconName;
  readonly sections: readonly ArticleSection[];
}

/** A heading + paragraphs block within an article. */
export interface ArticleSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
}

/** A company value / principle. */
export interface CompanyValue {
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
}

/** A milestone / achievement. */
export interface Achievement {
  readonly label: string;
  readonly value: string;
  readonly icon: IconName;
}

/** Business contact + location details. */
export interface ContactChannel {
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly icon: IconName;
}

/** Office opening hours row. */
export interface OfficeHour {
  readonly day: string;
  readonly hours: string;
}

/** Resolves an {@link IconName} to a concrete Lucide component. */
export type IconResolver = (name: IconName) => LucideIcon;

/** Contact form payload shape (client + API share this). */
export interface ContactFormValues {
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly service: string;
  readonly message: string;
}
