import type { Article } from "@/types";

/**
 * Knowledge-center articles. Content is intentionally practical and India-
 * specific. Kept as structured data so both the listing and detail pages, plus
 * JSON-LD, can render from a single source.
 */
export const articles: readonly Article[] = [
  {
    slug: "gst-registration-guide-2026",
    title: "GST Registration in 2026: A Complete Guide for Small Businesses",
    excerpt:
      "Who needs to register, the documents you'll need, the thresholds that apply, and how to avoid the common mistakes that delay approval.",
    category: "GST",
    readingTime: 6,
    publishedAt: "2026-05-12",
    author: "Siri Tax Consultancy",
    icon: "receipt",
    sections: [
      {
        heading: "Who needs to register for GST?",
        paragraphs: [
          "GST registration is mandatory once your aggregate turnover crosses the prescribed threshold, but several other triggers make it compulsory regardless of turnover.",
        ],
        bullets: [
          "Turnover above ₹40 lakh for goods (₹20 lakh for services) in most states",
          "Any inter-state supply of goods",
          "E-commerce operators and sellers on marketplaces",
          "Businesses liable under reverse charge",
          "Casual and non-resident taxable persons",
        ],
      },
      {
        heading: "Documents you'll need",
        paragraphs: [
          "Keeping these ready before you start makes the application smooth and avoids back-and-forth with the department.",
        ],
        bullets: [
          "PAN and Aadhaar of the applicant",
          "Proof of business address (electricity bill, rent agreement, or ownership proof)",
          "Bank account proof or a cancelled cheque",
          "Passport-size photograph",
          "Constitution proof — partnership deed or certificate of incorporation",
        ],
      },
      {
        heading: "Regular vs Composition scheme",
        paragraphs: [
          "The regular scheme lets you claim input tax credit and is suited to most businesses, especially those making inter-state supplies. The composition scheme offers a lower, fixed rate and simpler quarterly filing for small intra-state businesses, but you cannot claim input tax credit or make inter-state sales.",
          "Choosing correctly at registration saves considerable effort later — we assess your supply pattern before recommending a scheme.",
        ],
      },
      {
        heading: "Common mistakes that delay approval",
        paragraphs: [
          "Most rejections come down to avoidable errors in the application.",
        ],
        bullets: [
          "Blurry or mismatched address proof",
          "Business name not matching PAN records",
          "Incorrect principal place of business details",
          "Ignoring department clarification notices within the time limit",
        ],
      },
    ],
  },
  {
    slug: "old-vs-new-tax-regime",
    title: "Old vs New Tax Regime: Which One Actually Saves You More?",
    excerpt:
      "A practical framework to decide between the old and new income-tax regimes based on your deductions, income level and financial goals.",
    category: "Income Tax",
    readingTime: 5,
    publishedAt: "2026-04-28",
    author: "Siri Tax Consultancy",
    icon: "file-text",
    sections: [
      {
        heading: "The core trade-off",
        paragraphs: [
          "The new regime offers lower slab rates but removes most deductions and exemptions. The old regime keeps higher rates but lets you claim deductions like 80C, 80D, HRA and home-loan interest.",
          "In short: if you invest and claim significant deductions, the old regime often wins. If you have few deductions and want simplicity, the new regime is usually better.",
        ],
      },
      {
        heading: "When the old regime usually wins",
        paragraphs: ["The old regime tends to save more when your deductions are substantial."],
        bullets: [
          "You fully use the ₹1.5 lakh 80C limit",
          "You pay significant home-loan interest",
          "You claim HRA on rent paid",
          "You have health insurance premiums under 80D",
        ],
      },
      {
        heading: "When the new regime usually wins",
        paragraphs: ["The new regime tends to be better when deductions are minimal."],
        bullets: [
          "You don't invest heavily in 80C instruments",
          "You don't claim HRA or home-loan benefits",
          "You prefer simpler, lower flat rates",
          "You're early in your career with few commitments",
        ],
      },
      {
        heading: "Our recommendation",
        paragraphs: [
          "Never guess. The only reliable way to decide is to compute your actual tax liability under both regimes for the year. We run this comparison for every client as part of income-tax filing and file whichever legally saves you more.",
        ],
      },
    ],
  },
  {
    slug: "choosing-business-structure",
    title: "Proprietorship, Partnership, LLP or Company? Choosing Your Structure",
    excerpt:
      "The pros and cons of each business structure in India — liability, compliance, taxation and funding — to help you start on the right footing.",
    category: "Registration",
    readingTime: 7,
    publishedAt: "2026-04-10",
    author: "Siri Tax Consultancy",
    icon: "building",
    sections: [
      {
        heading: "Sole proprietorship",
        paragraphs: [
          "The simplest and cheapest structure, ideal for solo founders and small local businesses. There's no legal separation between you and the business, which means unlimited personal liability but minimal compliance.",
        ],
        bullets: [
          "Fastest and lowest-cost to start",
          "Taxed at individual slab rates",
          "Unlimited personal liability",
          "Best for small, low-risk businesses",
        ],
      },
      {
        heading: "Partnership firm",
        paragraphs: [
          "Two or more people sharing ownership under a partnership deed. Easy to set up, but partners carry unlimited joint liability unless structured as an LLP.",
        ],
        bullets: [
          "Governed by a partnership deed",
          "Shared capital and responsibilities",
          "Unlimited liability for partners",
          "Suited to small collaborative businesses",
        ],
      },
      {
        heading: "Limited Liability Partnership (LLP)",
        paragraphs: [
          "Combines the flexibility of a partnership with the limited liability of a company. Popular with professional and service firms that want protection without heavy compliance.",
        ],
        bullets: [
          "Limited liability for partners",
          "Lighter compliance than a company",
          "Separate legal entity",
          "Great for service and professional firms",
        ],
      },
      {
        heading: "Private Limited company",
        paragraphs: [
          "The preferred structure for businesses that plan to raise funding, issue shares or scale significantly. Offers the strongest credibility and limited liability, in exchange for more compliance.",
        ],
        bullets: [
          "Limited liability and strong credibility",
          "Can raise equity funding",
          "Higher compliance (ROC, audits)",
          "Best for high-growth, fundable startups",
        ],
      },
    ],
  },
  {
    slug: "msme-udyam-benefits",
    title: "MSME (Udyam) Registration: Benefits Every Small Business Should Claim",
    excerpt:
      "Udyam registration is free, fast and unlocks real financial benefits. Here's exactly what you gain and how to qualify.",
    category: "Registration",
    readingTime: 4,
    publishedAt: "2026-03-22",
    author: "Siri Tax Consultancy",
    icon: "badge-check",
    sections: [
      {
        heading: "What is Udyam registration?",
        paragraphs: [
          "Udyam is the government's official registration for Micro, Small and Medium Enterprises. It classifies your business based on investment and turnover, and grants access to a range of MSME benefits.",
        ],
      },
      {
        heading: "Key benefits",
        paragraphs: ["Registration unlocks financial and legal advantages that most small businesses leave on the table."],
        bullets: [
          "Collateral-free bank loans under government schemes",
          "Priority-sector lending and lower interest rates",
          "Protection against delayed payments from buyers",
          "Subsidies on patents, trademarks and certifications",
          "Preference in government tenders",
        ],
      },
      {
        heading: "Who can register?",
        paragraphs: [
          "Manufacturers, service providers, traders, proprietors, partnerships, LLPs and companies can all register, provided they fall within the investment and turnover limits for micro, small or medium enterprises. Registration is Aadhaar-based and can often be completed the same day.",
        ],
      },
    ],
  },
  {
    slug: "tds-basics-for-businesses",
    title: "TDS Basics: What Every Business Deducting Tax Must Know",
    excerpt:
      "When to deduct TDS, the returns you must file, the deadlines, and how to avoid the penalties that catch businesses off guard.",
    category: "Income Tax",
    readingTime: 5,
    publishedAt: "2026-03-05",
    author: "Siri Tax Consultancy",
    icon: "file-check",
    sections: [
      {
        heading: "What is TDS and when does it apply?",
        paragraphs: [
          "Tax Deducted at Source (TDS) requires the payer to deduct tax before making certain payments — salaries, rent, professional fees, contractor payments and more — and deposit it with the government on the recipient's behalf.",
          "If your business makes such payments above the specified thresholds, you must obtain a TAN and comply with TDS obligations.",
        ],
      },
      {
        heading: "The returns you must file",
        paragraphs: ["TDS returns are filed quarterly, with the form depending on the nature of the deduction."],
        bullets: [
          "Form 24Q — TDS on salaries",
          "Form 26Q — TDS on non-salary payments to residents",
          "Form 27Q — TDS on payments to non-residents",
          "Form 16 / 16A — certificates issued to deductees",
        ],
      },
      {
        heading: "Avoiding penalties",
        paragraphs: [
          "Late deduction, late deposit and late filing each attract interest and fees, and disallowed expenses can inflate your tax bill. A disciplined quarterly process — which we manage for our clients — keeps you fully compliant and penalty-free.",
        ],
      },
    ],
  },
  {
    slug: "gst-return-types-explained",
    title: "GSTR-1, GSTR-3B, GSTR-9: GST Return Types Explained Simply",
    excerpt:
      "A plain-English breakdown of the main GST returns, who files what, and how often — so you always know your obligations.",
    category: "GST",
    readingTime: 5,
    publishedAt: "2026-02-18",
    author: "Siri Tax Consultancy",
    icon: "refresh",
    sections: [
      {
        heading: "GSTR-1 — outward supplies",
        paragraphs: [
          "GSTR-1 reports the details of all your sales (outward supplies) for the period. It's filed monthly or quarterly depending on your turnover and scheme, and feeds your buyers' input tax credit.",
        ],
      },
      {
        heading: "GSTR-3B — summary return",
        paragraphs: [
          "GSTR-3B is a self-declared summary of your sales, input tax credit claimed and net tax payable. This is where you actually pay your GST for the period, so accuracy and reconciliation matter.",
        ],
      },
      {
        heading: "GSTR-9 — annual return",
        paragraphs: [
          "GSTR-9 is the annual consolidation of all your monthly or quarterly returns for the financial year. It reconciles what you filed and paid across the year, and is mandatory above the prescribed turnover.",
        ],
      },
      {
        heading: "Getting it right, every period",
        paragraphs: [
          "The key to clean GST compliance is reconciling your GSTR-2B (available input tax credit) against your purchases before filing GSTR-3B. This maximises your legitimate credit and prevents mismatches. Our monthly filing service handles this reconciliation as standard.",
        ],
      },
    ],
  },
];

/** Fast lookup of an article by slug. */
export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

/** Slugs for `generateStaticParams`. */
export function getAllArticleSlugs(): readonly string[] {
  return articles.map((article) => article.slug);
}

/** Distinct article categories. */
export function getArticleCategories(): readonly string[] {
  return Array.from(new Set(articles.map((article) => article.category)));
}
