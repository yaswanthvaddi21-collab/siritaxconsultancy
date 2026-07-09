import type { FaqItem } from "@/types";

/** Frequently-asked questions, grouped by category. */
export const faqs: readonly FaqItem[] = [
  {
    category: "General",
    question: "Where is Siri Tax Consultancy located and who do you serve?",
    answer:
      "We are based in Srikakulam, Andhra Pradesh, and serve individuals, proprietors, firms and companies across the district and beyond. Most of our services are delivered online, so we work with clients anywhere in India.",
  },
  {
    category: "General",
    question: "How do I get started with a service?",
    answer:
      "Simply reach out via the contact form, phone or WhatsApp for a free consultation. We'll understand your requirement, recommend the right service, share a document checklist and a transparent quote before any work begins.",
  },
  {
    category: "Pricing",
    question: "Are your prices fixed and transparent?",
    answer:
      "Yes. We share a clear, upfront quote for the full scope of work before starting. Government fees, where applicable, are billed at actuals with no hidden markup. You'll never be surprised by a bill.",
  },
  {
    category: "GST",
    question: "Who needs to register for GST?",
    answer:
      "Businesses with an aggregate turnover above the threshold (₹40 lakh for goods and ₹20 lakh for services in most states), those making inter-state supplies, e-commerce sellers, and anyone voluntarily opting in must register. We'll assess your specific case in the consultation.",
  },
  {
    category: "GST",
    question: "What happens if I miss a GST return deadline?",
    answer:
      "Late filing attracts a daily late fee plus interest on any tax due, and can block your e-way bills and input tax credit. Our return-filing service tracks every due date proactively so you stay penalty-free.",
  },
  {
    category: "Income Tax",
    question: "Should I file under the old or new tax regime?",
    answer:
      "It depends on your deductions and exemptions. We compute your tax under both regimes and file whichever legally saves you more — this optimisation is included as standard in our income-tax filing service.",
  },
  {
    category: "Income Tax",
    question: "Can you help if I've received an income-tax notice?",
    answer:
      "Absolutely. We review the notice, explain what it means, prepare the appropriate response and represent your case — for defective returns, mismatches, scrutiny and more.",
  },
  {
    category: "Registrations",
    question: "How long does company registration take?",
    answer:
      "Typically 10–15 working days once all documents and digital signatures are ready, subject to MCA processing times. We handle name approval, DIN, DSC, incorporation filing and the certificate end to end.",
  },
  {
    category: "Registrations",
    question: "What's the difference between an LLP and a Private Limited company?",
    answer:
      "An LLP offers limited liability with lighter compliance and is popular with professional and service firms. A Private Limited company is preferred when you plan to raise equity funding or issue shares. We'll recommend the best fit for your goals.",
  },
  {
    category: "Compliance",
    question: "Do you offer ongoing monthly compliance?",
    answer:
      "Yes. Our Business Compliance retainer manages all your recurring filings — GST, TDS, income tax, professional tax and ROC — from a single point of contact, with proactive reminders and monthly reports.",
  },
];

/** Distinct FAQ categories, in display order. */
export const faqCategories: readonly string[] = [
  "General",
  "Pricing",
  "GST",
  "Income Tax",
  "Registrations",
  "Compliance",
];
