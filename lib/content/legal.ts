import { siteConfig } from "@/lib/config/site";

export interface LegalSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
}

/** Last-reviewed date shown on legal pages. */
export const legalUpdated = "9 July 2026";

export const privacyPolicy: readonly LegalSection[] = [
  {
    heading: "Introduction",
    paragraphs: [
      `This Privacy Policy explains how ${siteConfig.name} ("we", "us", "our") collects, uses and protects the personal information you provide when you use our website or engage our services. By using our website, you consent to the practices described here.`,
    ],
  },
  {
    heading: "Information we collect",
    paragraphs: [
      "We collect information you voluntarily provide and limited technical data required to operate the site securely.",
    ],
    bullets: [
      "Contact details you submit — name, email, phone number and enquiry message",
      "Documents and financial information you share to deliver a service you engage us for",
      "Basic technical data such as browser type and pages visited, used to improve the site",
    ],
  },
  {
    heading: "How we use your information",
    paragraphs: ["We use your information solely to serve you and operate our business."],
    bullets: [
      "To respond to your enquiries and provide the services you request",
      "To prepare, file and manage your tax and compliance matters",
      "To send service-related updates and important reminders",
      "To meet our own legal and regulatory obligations",
    ],
  },
  {
    heading: "How we protect your data",
    paragraphs: [
      "We treat your financial and personal information as strictly confidential. We apply reasonable technical and organisational measures to protect it against unauthorised access, disclosure or misuse, and access is limited to team members who need it to deliver your service.",
    ],
  },
  {
    heading: "Sharing of information",
    paragraphs: [
      "We do not sell or rent your personal information. We only share it where necessary to deliver your service — for example, filing with government portals on your behalf — or where required by law.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: [
      `You may request access to, correction of, or deletion of your personal information at any time by contacting us at ${siteConfig.contact.email}. We will respond within a reasonable timeframe.`,
    ],
  },
  {
    heading: "Cookies",
    paragraphs: [
      "Our website may use minimal cookies or similar technologies to remember preferences and understand usage. You can control cookies through your browser settings.",
    ],
  },
  {
    heading: "Contact us",
    paragraphs: [
      `If you have any questions about this Privacy Policy, please contact us at ${siteConfig.contact.email} or ${siteConfig.contact.phone}.`,
    ],
  },
];

export const termsOfService: readonly LegalSection[] = [
  {
    heading: "Agreement to terms",
    paragraphs: [
      `These Terms of Service govern your use of the ${siteConfig.name} website and the services we provide. By accessing our website or engaging our services, you agree to these terms.`,
    ],
  },
  {
    heading: "Our services",
    paragraphs: [
      "We provide tax, registration and compliance consultancy services. The scope, deliverables and fees for any engagement will be agreed with you in advance. Information on this website is for general guidance only and does not constitute professional advice until we are formally engaged.",
    ],
  },
  {
    heading: "Your responsibilities",
    paragraphs: ["To deliver our services accurately and on time, we rely on you to:"],
    bullets: [
      "Provide accurate, complete and timely information and documents",
      "Respond promptly to our requests and clarifications",
      "Ensure the information you supply is truthful and lawfully obtained",
      "Make any government payments and statutory dues as advised",
    ],
  },
  {
    heading: "Fees and payments",
    paragraphs: [
      "Our professional fees are communicated upfront and are separate from any government or statutory fees, which are billed at actuals. Fees are payable as agreed in your engagement.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "While we exercise professional diligence, we are not liable for delays, penalties or losses arising from inaccurate or incomplete information provided by you, changes in law, or delays by government authorities beyond our control. Our total liability for any engagement is limited to the professional fees paid for that engagement.",
    ],
  },
  {
    heading: "Confidentiality",
    paragraphs: [
      "We treat all client information as confidential and use it only to deliver the agreed services, as described in our Privacy Policy.",
    ],
  },
  {
    heading: "Intellectual property",
    paragraphs: [
      "All content on this website — including text, graphics, logos and design — is the property of the firm and may not be reproduced without permission.",
    ],
  },
  {
    heading: "Changes to these terms",
    paragraphs: [
      "We may update these terms from time to time. Continued use of our website or services after changes constitutes acceptance of the revised terms.",
    ],
  },
  {
    heading: "Contact us",
    paragraphs: [
      `For any questions about these Terms of Service, contact us at ${siteConfig.contact.email} or ${siteConfig.contact.phone}.`,
    ],
  },
];
