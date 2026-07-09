import type { Service, ServiceCategory, ServiceCategoryMeta } from "@/types";

/** Category metadata — labels, descriptions and icons for grouping/filtering. */
export const serviceCategories: readonly ServiceCategoryMeta[] = [
  {
    id: "gst",
    label: "GST Services",
    description: "Registration, returns and reconciliation done right.",
    icon: "receipt",
  },
  {
    id: "income-tax",
    label: "Income Tax & TDS",
    description: "Filings and returns that maximise savings, minimise risk.",
    icon: "file-text",
  },
  {
    id: "registration",
    label: "Business Registrations",
    description: "Incorporate and license your business the right way.",
    icon: "building",
  },
  {
    id: "compliance",
    label: "Compliance",
    description: "Stay audit-ready with proactive statutory compliance.",
    icon: "shield-check",
  },
  {
    id: "identity",
    label: "Digital Identity",
    description: "PAN, TAN and Digital Signature essentials.",
    icon: "fingerprint",
  },
  {
    id: "advisory",
    label: "Accounting & Advisory",
    description: "Books, payroll and advisory that scale with you.",
    icon: "bar-chart",
  },
];

export const services: readonly Service[] = [
  // ── GST ───────────────────────────────────────────────────────────────
  {
    slug: "gst-registration",
    title: "GST Registration",
    tagline: "Get your GSTIN quickly, without the paperwork headache.",
    description:
      "End-to-end GST registration for proprietors, firms and companies. We assess your eligibility, prepare the application, handle clarifications from the department and deliver your GSTIN — so you can start invoicing with confidence.",
    category: "gst",
    icon: "receipt",
    popular: true,
    startingPrice: 999,
    turnaround: "3–7 working days",
    highlights: [
      "Eligibility & scheme (regular vs composition) advisory",
      "Application drafting and ARN generation",
      "Handling departmental clarifications",
      "GSTIN + registration certificate delivery",
    ],
    documents: [
      "PAN & Aadhaar of the applicant",
      "Passport-size photograph",
      "Proof of business address (rent agreement / EB bill)",
      "Bank account details or cancelled cheque",
      "Business constitution proof (partnership deed / COI)",
    ],
    process: [
      "Share basic business details and documents",
      "We verify eligibility and pick the right scheme",
      "Application filed and ARN generated",
      "We respond to any department queries",
      "GSTIN issued and certificate handed over",
    ],
  },
  {
    slug: "gst-return-filing",
    title: "GST Return Filing",
    tagline: "Never miss a due date. Filed accurately, every month.",
    description:
      "Monthly, quarterly and annual GST return filing (GSTR-1, GSTR-3B, GSTR-9) with input tax credit reconciliation. We keep your filings clean, your ITC maximised and your late fees at zero.",
    category: "gst",
    icon: "refresh",
    popular: true,
    startingPrice: 499,
    turnaround: "Ongoing, before every due date",
    highlights: [
      "GSTR-1, GSTR-3B & GSTR-9 preparation and filing",
      "Input tax credit (ITC) reconciliation with GSTR-2B",
      "Due-date reminders and zero-late-fee commitment",
      "Notice handling and error rectification",
    ],
    documents: [
      "Sales invoices for the period",
      "Purchase invoices and expense bills",
      "Debit / credit notes issued",
      "Previous period filing details (for new clients)",
    ],
    process: [
      "Send us the period's sales & purchase data",
      "We reconcile ITC against GSTR-2B",
      "Draft return shared for your approval",
      "Return filed and acknowledgement sent",
      "Monthly compliance summary provided",
    ],
  },

  // ── Income Tax & TDS ──────────────────────────────────────────────────
  {
    slug: "income-tax-filing",
    title: "Income Tax Filing",
    tagline: "Maximise refunds. File error-free ITR for individuals.",
    description:
      "Personal income tax return filing for salaried professionals, freelancers and pensioners. We choose the right ITR form, claim every deduction you're entitled to, and get you the maximum lawful refund.",
    category: "income-tax",
    icon: "file-text",
    popular: true,
    startingPrice: 799,
    turnaround: "1–3 working days",
    highlights: [
      "Correct ITR form selection (ITR-1 to ITR-4)",
      "Old vs new regime optimisation",
      "Complete deduction & exemption planning",
      "e-Verification and refund tracking",
    ],
    documents: [
      "PAN & Aadhaar",
      "Form 16 / salary slips",
      "Bank interest & investment statements",
      "Deduction proofs (80C, 80D, home loan, etc.)",
      "Form 26AS / AIS",
    ],
    process: [
      "Share your income and investment documents",
      "We compute tax under both regimes",
      "Deductions optimised and return drafted",
      "You review, we file and e-verify",
      "Refund tracked until credited",
    ],
  },
  {
    slug: "income-tax-returns",
    title: "Income Tax Returns",
    tagline: "Business, capital-gains & complex returns handled end-to-end.",
    description:
      "Income tax return filing for businesses, professionals and investors — including presumptive taxation, capital gains, multiple income heads and income-tax notice responses.",
    category: "income-tax",
    icon: "scroll",
    startingPrice: 1499,
    turnaround: "2–5 working days",
    highlights: [
      "Business & professional income (ITR-3 / ITR-5)",
      "Presumptive taxation under 44AD / 44ADA",
      "Capital gains computation (shares, property, MF)",
      "Income-tax notice & scrutiny support",
    ],
    documents: [
      "PAN & Aadhaar",
      "Profit & loss and balance sheet",
      "Capital gains statements / broker reports",
      "Bank statements for the financial year",
      "Previous ITR acknowledgement",
    ],
    process: [
      "Consultation to map all income heads",
      "Books and statements reviewed",
      "Tax computed and return drafted",
      "Return filed after your approval",
      "Post-filing support for any notices",
    ],
  },
  {
    slug: "tds-filing",
    title: "TDS Filing",
    tagline: "Quarterly TDS returns filed on time, penalties avoided.",
    description:
      "Preparation and filing of quarterly TDS/TCS returns (24Q, 26Q, 27Q) with challan reconciliation and Form 16/16A generation. We keep your deductor compliance spotless.",
    category: "income-tax",
    icon: "file-check",
    startingPrice: 999,
    turnaround: "2–4 working days per quarter",
    highlights: [
      "Form 24Q, 26Q & 27Q preparation and filing",
      "Challan (OLTAS) reconciliation",
      "Form 16 / 16A generation",
      "Correction returns and default resolution",
    ],
    documents: [
      "TAN details",
      "Deductee PAN and payment details",
      "TDS challan copies",
      "Nature of payments and rates applied",
    ],
    process: [
      "Share deduction and challan data",
      "We validate PANs and reconcile challans",
      "Return prepared and filed with TRACES",
      "Form 16 / 16A generated for deductees",
      "Any defaults resolved via correction returns",
    ],
  },

  // ── Registrations ─────────────────────────────────────────────────────
  {
    slug: "msme-registration",
    title: "MSME Registration",
    tagline: "Unlock subsidies & priority credit with Udyam.",
    description:
      "Udyam (MSME) registration to unlock government subsidies, collateral-free loans, priority-sector lending and protection against delayed payments — completed the same day in most cases.",
    category: "registration",
    icon: "badge-check",
    startingPrice: 499,
    turnaround: "Same day – 2 working days",
    highlights: [
      "Udyam registration certificate",
      "Access to MSME schemes & subsidies",
      "Collateral-free loan eligibility",
      "Protection under delayed-payment law",
    ],
    documents: [
      "Aadhaar of the proprietor / authorised signatory",
      "PAN of the business",
      "Business address & bank details",
      "Investment & turnover figures",
    ],
    process: [
      "Share Aadhaar, PAN and business details",
      "We classify your enterprise (micro/small/medium)",
      "Udyam application filed",
      "Registration certificate delivered",
    ],
  },
  {
    slug: "fssai-registration",
    title: "FSSAI Registration",
    tagline: "Food license for restaurants, sellers & manufacturers.",
    description:
      "FSSAI food license and registration (Basic, State and Central) for anyone in the food business — from home kitchens to manufacturers. We identify the right category and get you compliant.",
    category: "registration",
    icon: "shield-check",
    startingPrice: 1499,
    turnaround: "7–15 working days",
    highlights: [
      "Basic, State & Central license guidance",
      "Correct category & tenure selection",
      "Application drafting and follow-up",
      "License certificate delivery",
    ],
    documents: [
      "Photo ID & address proof of applicant",
      "Passport-size photograph",
      "Business address proof",
      "List of food products / categories",
      "Layout plan (for manufacturers)",
    ],
    process: [
      "Determine the applicable license tier",
      "Prepare and submit the application",
      "Coordinate any inspection, if required",
      "License issued and delivered to you",
    ],
  },
  {
    slug: "shop-establishment-registration",
    title: "Shop & Establishment Registration",
    tagline: "Mandatory local license for your shop or office.",
    description:
      "Shop & Establishment Act registration with the Andhra Pradesh labour department — the foundational license every commercial premises needs, and a prerequisite for opening a current account.",
    category: "registration",
    icon: "store",
    startingPrice: 999,
    turnaround: "5–10 working days",
    highlights: [
      "State labour-department registration",
      "Enables current-account opening",
      "Employer & employee compliance basics",
      "Renewal reminders",
    ],
    documents: [
      "Owner PAN & Aadhaar",
      "Business address proof",
      "Employee details (if any)",
      "Nature of business",
    ],
    process: [
      "Collect establishment and owner details",
      "Application filed with the labour department",
      "Fees paid and query resolution",
      "Registration certificate delivered",
    ],
  },
  {
    slug: "startup-registration",
    title: "Startup Registration",
    tagline: "DPIIT recognition, tax holidays & investor readiness.",
    description:
      "Startup India (DPIIT) recognition to access a 3-year income-tax holiday, self-certification, faster patent processing and eligibility for government funding — plus guidance to become investor-ready.",
    category: "registration",
    icon: "rocket",
    startingPrice: 2999,
    turnaround: "7–15 working days",
    highlights: [
      "DPIIT startup recognition",
      "Eligibility for tax exemptions (80-IAC)",
      "Self-certification under labour & environment laws",
      "Investor & pitch readiness guidance",
    ],
    documents: [
      "Certificate of incorporation",
      "Company PAN",
      "Brief write-up / pitch of the innovation",
      "Director details and website (if any)",
    ],
    process: [
      "Assess eligibility for DPIIT recognition",
      "Prepare the innovation write-up",
      "File the Startup India application",
      "Recognition certificate delivered",
    ],
  },
  {
    slug: "company-registration",
    title: "Company Registration",
    tagline: "Incorporate a Private Limited or OPC, fully compliant.",
    description:
      "Private Limited and One Person Company incorporation via MCA SPICe+ — including name approval, DIN, DSC, PAN, TAN and the certificate of incorporation. Everything you need to launch a credible, fundable company.",
    category: "registration",
    icon: "building",
    popular: true,
    startingPrice: 6999,
    turnaround: "10–15 working days",
    highlights: [
      "Name reservation (RUN / SPICe+)",
      "DIN & DSC for directors",
      "MoA, AoA & incorporation filing",
      "PAN, TAN & bank-account guidance",
    ],
    documents: [
      "PAN & Aadhaar of all directors",
      "Passport-size photographs",
      "Address proof of directors",
      "Registered office proof (EB bill + NOC)",
    ],
    process: [
      "Reserve your company name",
      "Obtain DIN and DSC for directors",
      "Draft MoA & AoA and file SPICe+",
      "Receive certificate of incorporation",
      "Guidance on post-incorporation compliance",
    ],
  },
  {
    slug: "partnership-firm-registration",
    title: "Partnership Firm Registration",
    tagline: "A watertight partnership deed and registration.",
    description:
      "Partnership firm registration with a professionally-drafted partnership deed covering profit sharing, roles, capital and exit terms — registered with the Registrar of Firms for legal standing.",
    category: "registration",
    icon: "handshake",
    startingPrice: 2499,
    turnaround: "5–10 working days",
    highlights: [
      "Custom partnership deed drafting",
      "Registrar of Firms registration",
      "PAN & bank-account setup guidance",
      "Profit-sharing & governance clauses",
    ],
    documents: [
      "PAN & Aadhaar of all partners",
      "Passport-size photographs",
      "Firm address proof",
      "Capital contribution details",
    ],
    process: [
      "Discuss partnership terms",
      "Draft and finalise the deed",
      "Stamp and notarise the deed",
      "Register with the Registrar of Firms",
    ],
  },
  {
    slug: "llp-registration",
    title: "LLP Registration",
    tagline: "Limited liability with partnership flexibility.",
    description:
      "Limited Liability Partnership incorporation via MCA — combining limited liability protection with operational flexibility and lower compliance than a company. Ideal for professional and service firms.",
    category: "registration",
    icon: "briefcase",
    startingPrice: 5999,
    turnaround: "10–15 working days",
    highlights: [
      "Name reservation and DPIN",
      "DSC for designated partners",
      "LLP agreement drafting and filing",
      "PAN, TAN & compliance setup",
    ],
    documents: [
      "PAN & Aadhaar of partners",
      "Passport-size photographs",
      "Address proof of partners",
      "Registered office proof + NOC",
    ],
    process: [
      "Reserve the LLP name",
      "Obtain DPIN and DSC",
      "File incorporation (FiLLiP)",
      "Draft and file the LLP agreement",
      "Receive incorporation certificate",
    ],
  },
  {
    slug: "proprietorship-registration",
    title: "Proprietorship Registration",
    tagline: "The fastest way to make your business official.",
    description:
      "Sole proprietorship setup — the simplest business structure for individuals. We arrange the right combination of registrations (GST, MSME, Shop Act) to give your proprietorship a formal identity and a current account.",
    category: "registration",
    icon: "user-check",
    startingPrice: 1499,
    turnaround: "3–7 working days",
    highlights: [
      "Right mix of registrations for your case",
      "Current-account enablement",
      "GST / MSME / Shop Act as needed",
      "Low-cost, fast setup",
    ],
    documents: [
      "PAN & Aadhaar of the proprietor",
      "Business address proof",
      "Passport-size photograph",
      "Nature of business details",
    ],
    process: [
      "Understand your business activity",
      "Recommend the required registrations",
      "File the applications",
      "Deliver certificates & account guidance",
    ],
  },
  {
    slug: "trademark-registration",
    title: "Trademark Registration",
    tagline: "Protect your brand name and logo, nationwide.",
    description:
      "Trademark search, class selection and filing to protect your brand name, logo or slogan across India — securing the ™ mark on filing and guiding you to the ® registration.",
    category: "registration",
    icon: "shield",
    startingPrice: 3499,
    turnaround: "2–3 working days to file",
    highlights: [
      "Comprehensive trademark search",
      "Correct class(es) identification",
      "Application filing (TM-A)",
      "Objection & opposition support",
    ],
    documents: [
      "Brand name / logo file",
      "Applicant PAN & address proof",
      "Business registration proof (if any)",
      "Udyam certificate (for reduced fees)",
    ],
    process: [
      "Conduct a trademark availability search",
      "Identify the right classes",
      "File the trademark application",
      "Track status & respond to objections",
    ],
  },

  // ── Digital Identity ──────────────────────────────────────────────────
  {
    slug: "pan-services",
    title: "PAN Services",
    tagline: "New PAN, corrections and reprints — hassle-free.",
    description:
      "Application for new PAN cards, corrections, reprints and linking for individuals, firms and companies. A small but essential service we handle same-day.",
    category: "identity",
    icon: "credit-card",
    startingPrice: 299,
    turnaround: "Same day filing",
    highlights: [
      "New PAN for individuals & entities",
      "Corrections & updates",
      "Reprint / duplicate PAN",
      "PAN–Aadhaar linking",
    ],
    documents: [
      "Identity proof",
      "Address proof",
      "Date-of-birth proof",
      "Passport-size photograph",
    ],
    process: [
      "Share documents and requirement",
      "Application prepared and submitted",
      "Acknowledgement shared",
      "PAN delivered on issuance",
    ],
  },
  {
    slug: "tan-services",
    title: "TAN Services",
    tagline: "TAN registration for TDS deductors.",
    description:
      "Tax Deduction and Collection Account Number (TAN) application and corrections — mandatory for any business deducting TDS. We get your TAN so you can start deducting and depositing tax correctly.",
    category: "identity",
    icon: "fingerprint",
    startingPrice: 499,
    turnaround: "3–5 working days",
    highlights: [
      "New TAN application (Form 49B)",
      "TAN corrections & updates",
      "Guidance on TDS obligations",
      "Linked to your TDS filing service",
    ],
    documents: [
      "Entity PAN",
      "Business address proof",
      "Authorised signatory details",
    ],
    process: [
      "Collect entity details",
      "File Form 49B",
      "Acknowledgement shared",
      "TAN allotted and delivered",
    ],
  },
  {
    slug: "dsc-services",
    title: "DSC Services",
    tagline: "Class-3 Digital Signature Certificates, fast.",
    description:
      "Class-3 Digital Signature Certificates (Signing & Encryption) for company filings, tenders, GST and income-tax e-filing — issued on a secure USB token with 1 to 3 year validity.",
    category: "identity",
    icon: "file-signature",
    startingPrice: 999,
    turnaround: "1–2 working days",
    highlights: [
      "Class-3 signing & encryption certificates",
      "1, 2 or 3-year validity options",
      "Secure USB token included",
      "For MCA, GST, ITR & e-tenders",
    ],
    documents: [
      "PAN & Aadhaar",
      "Passport-size photograph",
      "Email & mobile for video verification",
    ],
    process: [
      "Choose validity and certificate class",
      "Complete paperless video KYC",
      "DSC issued to a secure token",
      "Token delivered / downloaded",
    ],
  },

  // ── Compliance ────────────────────────────────────────────────────────
  {
    slug: "professional-tax",
    title: "Professional Tax",
    tagline: "PT registration & returns for employers.",
    description:
      "Professional Tax registration (PTEC & PTRC) and periodic return filing for employers and professionals in Andhra Pradesh — keeping your payroll statutorily compliant.",
    category: "compliance",
    icon: "wallet",
    startingPrice: 999,
    turnaround: "5–10 working days",
    highlights: [
      "PTEC & PTRC registration",
      "Periodic PT return filing",
      "Employee slab computation",
      "Due-date management",
    ],
    documents: [
      "Business registration proof",
      "Employee count & salary details",
      "Owner PAN & address proof",
    ],
    process: [
      "Register for PTEC and PTRC",
      "Map employee tax slabs",
      "File periodic returns",
      "Ongoing compliance reminders",
    ],
  },
  {
    slug: "roc-compliance",
    title: "ROC Compliance",
    tagline: "Annual MCA filings kept perfectly up to date.",
    description:
      "Annual Registrar of Companies compliance for companies and LLPs — AOC-4, MGT-7, DIR-3 KYC, director reports and event-based filings. Avoid heavy penalties and keep your entity in good standing.",
    category: "compliance",
    icon: "landmark",
    startingPrice: 4999,
    turnaround: "Ongoing, as per due dates",
    highlights: [
      "Annual returns (AOC-4, MGT-7)",
      "Director KYC (DIR-3 KYC)",
      "Board & AGM documentation",
      "Event-based MCA filings",
    ],
    documents: [
      "Financial statements",
      "Director details & DSCs",
      "Shareholding & board resolutions",
      "Previous filing records",
    ],
    process: [
      "Compliance calendar mapped for your entity",
      "Financials and resolutions prepared",
      "MCA forms filed before due dates",
      "Annual compliance report shared",
    ],
  },
  {
    slug: "business-compliance",
    title: "Business Compliance",
    tagline: "One partner for every statutory deadline.",
    description:
      "A managed compliance retainer that tracks and files everything your business needs — GST, TDS, income tax, PT, ROC and labour — from a single dashboard with proactive reminders. Never miss a deadline again.",
    category: "compliance",
    icon: "clipboard",
    popular: true,
    startingPrice: 2499,
    turnaround: "Ongoing monthly retainer",
    highlights: [
      "All statutory filings under one roof",
      "Proactive due-date calendar",
      "Dedicated compliance manager",
      "Monthly health-check reports",
    ],
    documents: [
      "Business registration certificates",
      "Login credentials for portals",
      "Prior compliance history",
      "Monthly transaction data",
    ],
    process: [
      "Audit your current compliance status",
      "Build a tailored compliance calendar",
      "Execute filings across all statutes",
      "Report monthly on your compliance health",
    ],
  },

  // ── Accounting & Advisory ─────────────────────────────────────────────
  {
    slug: "accounting-bookkeeping",
    title: "Accounting & Bookkeeping",
    tagline: "Clean, real-time books you can actually rely on.",
    description:
      "Outsourced accounting and bookkeeping on modern software — accurate ledgers, bank reconciliation, receivables/payables tracking and monthly financial statements that give you a clear view of your business.",
    category: "advisory",
    icon: "bar-chart",
    startingPrice: 1999,
    turnaround: "Ongoing monthly",
    highlights: [
      "Day-to-day bookkeeping on cloud software",
      "Bank & ledger reconciliation",
      "Receivables / payables tracking",
      "Monthly P&L and balance sheet",
    ],
    documents: [
      "Bank statements",
      "Sales & purchase invoices",
      "Expense bills & receipts",
      "Opening balances (for new clients)",
    ],
    process: [
      "Set up your chart of accounts",
      "Record and categorise transactions",
      "Reconcile banks and ledgers",
      "Deliver monthly financial reports",
    ],
  },
  {
    slug: "payroll",
    title: "Payroll",
    tagline: "Accurate payroll with PF, ESI & TDS built in.",
    description:
      "End-to-end payroll processing — salary computation, payslips, PF/ESI, professional tax and TDS on salary — delivered on time so your team is paid right and your statutory dues are covered.",
    category: "advisory",
    icon: "hand-coins",
    startingPrice: 1499,
    turnaround: "Monthly payroll cycle",
    highlights: [
      "Salary structuring & payslip generation",
      "PF, ESI & professional-tax computation",
      "TDS on salary and Form 16",
      "Compliance-ready payroll registers",
    ],
    documents: [
      "Employee master & salary structures",
      "Attendance / leave data",
      "PF & ESI registration details",
      "Bank details for disbursement",
    ],
    process: [
      "Onboard employee and salary data",
      "Process monthly payroll",
      "Generate payslips and statutory reports",
      "File PF / ESI / PT and TDS",
    ],
  },
];

/** Fast lookup of a service by its slug. */
export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

/** All services belonging to a category. */
export function getServicesByCategory(category: ServiceCategory): readonly Service[] {
  return services.filter((service) => service.category === category);
}

/** Popular services, used for homepage previews and cross-sell. */
export function getPopularServices(): readonly Service[] {
  return services.filter((service) => service.popular);
}

/** Slugs for `generateStaticParams`. */
export function getAllServiceSlugs(): readonly string[] {
  return services.map((service) => service.slug);
}
