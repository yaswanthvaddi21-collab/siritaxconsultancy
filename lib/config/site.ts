/**
 * Single source of truth for business identity, contact channels and config.
 *
 * NOTE: The phone number and street address below are placeholders formatted
 * for easy find-and-replace before go-live. Update them (and
 * `NEXT_PUBLIC_SITE_URL`) with the real business details.
 */

export const siteConfig = {
  name: "Siri Tax Consultancy",
  legalName: "Siri Tax Consultancy",
  shortName: "Siri Tax",
  tagline: "Tax & compliance, engineered simple.",
  description:
    "Siri Tax Consultancy helps businesses and individuals in Srikakulam, Andhra Pradesh with GST, income tax, company registration and end-to-end compliance — fast, transparent and expertly handled.",

  // Canonical URL — override in production via NEXT_PUBLIC_SITE_URL.
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://www.siritaxconsultancy.in",

  locale: "en-IN",
  foundingYear: 2015,

  contact: {
    email: "gsttaxconsultancy21@gmail.com",
    // Placeholder — replace with the live business number.
    phone: "+91 90000 00000",
    phoneHref: "tel:+919000000000",
    whatsapp: "919000000000",
    whatsappHref: "https://wa.me/919000000000",
  },

  address: {
    line1: "Balaga Main Road",
    line2: "Near Clock Tower",
    city: "Srikakulam",
    state: "Andhra Pradesh",
    postalCode: "532001",
    country: "India",
    countryCode: "IN",
    // Approximate geo for schema / maps; refine to the exact office pin.
    geo: { latitude: 18.2949, longitude: 83.8938 },
    mapsQuery: "Srikakulam, Andhra Pradesh 532001",
  },

  hours: {
    weekdays: "9:30 AM – 7:30 PM",
    saturday: "9:30 AM – 5:00 PM",
    sunday: "Closed",
  },

  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
    twitter: "https://twitter.com/",
  },

  author: {
    name: "Siri Tax Consultancy",
    twitter: "@siritax",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Fully-formatted single-line postal address. */
export const formattedAddress = [
  siteConfig.address.line1,
  siteConfig.address.line2,
  `${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.postalCode}`,
  siteConfig.address.country,
].join(", ");

/** Pre-built Google Maps embed URL (no API key required). */
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  siteConfig.address.mapsQuery,
)}&output=embed`;

/** Direct link to open the location in Google Maps. */
export const mapsLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  siteConfig.address.mapsQuery,
)}`;
