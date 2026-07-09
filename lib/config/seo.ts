import type { Metadata } from "next";
import { siteConfig } from "./site";

const DEFAULT_OG = "/opengraph-image";

/** Global keyword set — deliberately local + service focused for lead gen. */
export const seoKeywords: readonly string[] = [
  "tax consultant Srikakulam",
  "GST registration Srikakulam",
  "GST return filing Andhra Pradesh",
  "income tax filing Srikakulam",
  "company registration Andhra Pradesh",
  "MSME registration",
  "FSSAI registration",
  "TDS filing",
  "accounting and bookkeeping Srikakulam",
  "business compliance consultant",
  "Siri Tax Consultancy",
];

interface CreateMetadataOptions {
  title?: string;
  description?: string;
  /** Path relative to the site root, e.g. "/services". */
  path?: string;
  keywords?: readonly string[];
  /** Set true on pages that should not be indexed. */
  noIndex?: boolean;
}

/**
 * Build a fully-formed {@link Metadata} object for a page, wiring up canonical
 * URLs, OpenGraph and Twitter cards consistently from the site config.
 */
export function createMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  keywords = seoKeywords,
  noIndex = false,
}: CreateMetadataOptions = {}): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  const fullTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} — ${siteConfig.tagline}`;

  return {
    title: fullTitle,
    description,
    keywords: [...keywords],
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [
        {
          url: DEFAULT_OG,
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [DEFAULT_OG],
      creator: siteConfig.author.twitter,
    },
  };
}
