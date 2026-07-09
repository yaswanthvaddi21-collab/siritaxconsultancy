import type { NavItem } from "@/types";

/** Primary header navigation. */
export const mainNav: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "GST Calculator", href: "/gst-calculator" },
  { label: "Knowledge", href: "/knowledge" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

/** Grouped footer navigation. */
export interface FooterColumn {
  readonly title: string;
  readonly links: readonly NavItem[];
}

export const footerNav: readonly FooterColumn[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Knowledge Center", href: "/knowledge" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Popular Services",
    links: [
      { label: "GST Registration", href: "/services/gst-registration" },
      { label: "GST Return Filing", href: "/services/gst-return-filing" },
      { label: "Income Tax Filing", href: "/services/income-tax-filing" },
      { label: "Company Registration", href: "/services/company-registration" },
    ],
  },
  {
    title: "Tools & Resources",
    links: [
      { label: "GST Calculator", href: "/gst-calculator" },
      { label: "Knowledge Center", href: "/knowledge" },
      { label: "FAQ", href: "/faq" },
      { label: "Book a Consultation", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];
