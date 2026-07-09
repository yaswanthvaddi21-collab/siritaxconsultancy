import type { Achievement, CompanyValue } from "@/types";

/** Company narrative used across the About page. */
export const aboutContent = {
  intro:
    "Siri Tax Consultancy is a modern tax and compliance firm based in Srikakulam, Andhra Pradesh. We combine deep regulatory expertise with a technology-first approach to make tax, registration and compliance genuinely effortless for businesses and individuals.",
  story: [
    "We started with a simple frustration: for most small businesses in and around Srikakulam, dealing with GST, income tax and registrations meant confusion, missed deadlines and unpredictable costs. Good advice was hard to find and harder to trust.",
    "So we built a different kind of consultancy — one that pairs qualified professionals with clean, transparent processes and modern tools. No jargon, no hidden fees, no chasing. Just accurate, on-time compliance and advice you can act on.",
    "Today we handle everything from a first-time GST registration to full-scale company compliance, and we're proud to be the long-term partner behind hundreds of local businesses.",
  ],
  mission:
    "To make tax and compliance simple, transparent and stress-free for every business we serve — so our clients can focus entirely on growing what they've built.",
  vision:
    "To be the most trusted tax and compliance partner in Andhra Pradesh, known for accuracy, integrity and genuinely caring about our clients' success.",
} as const;

/** Core principles that guide how we work. */
export const companyValues: readonly CompanyValue[] = [
  {
    title: "Integrity first",
    description:
      "We give honest advice, quote transparent prices and always act in your best interest — even when it's not the most profitable option for us.",
    icon: "shield",
  },
  {
    title: "Precision & accuracy",
    description:
      "Every number is checked, every filing reviewed. Compliance leaves no room for error, and neither do we.",
    icon: "target",
  },
  {
    title: "Client obsession",
    description:
      "We treat your business like our own. Fast responses, proactive reminders and a real person who knows your file.",
    icon: "handshake",
  },
  {
    title: "Clarity over jargon",
    description:
      "We explain the 'why' behind every recommendation in plain language, so you always understand your own compliance.",
    icon: "lightbulb",
  },
];

/** Founder profile. */
export const founder = {
  name: "The Siri Tax Team",
  role: "Founder & Lead Tax Consultant",
  bio: [
    "Siri Tax Consultancy is led by a team of experienced tax practitioners with over a decade of hands-on experience in GST, income tax, corporate law and statutory compliance across Andhra Pradesh.",
    "Having personally guided hundreds of proprietors, startups and established companies, the team's philosophy is simple: treat every client's compliance with the same diligence you'd apply to your own business.",
  ],
  credentials: [
    "10+ years in tax & compliance practice",
    "Specialists across GST, income tax & ROC",
    "Trusted by 1,200+ clients",
    "Based in and dedicated to Srikakulam",
  ],
  initials: "ST",
} as const;

/** Milestone achievements. */
export const achievements: readonly Achievement[] = [
  { label: "Clients served", value: "1,200+", icon: "users" },
  { label: "Filings completed", value: "8,500+", icon: "file-check" },
  { label: "Years of expertise", value: "10+", icon: "award" },
  { label: "Services offered", value: "22+", icon: "grid" },
  { label: "Client retention", value: "98%", icon: "trending" },
  { label: "Avg. response time", value: "< 2 hrs", icon: "clock" },
];
