import type { ProcessStep } from "@/types";

/** The 4-step "how we work" journey. */
export const processSteps: readonly ProcessStep[] = [
  {
    step: 1,
    title: "Free consultation",
    description:
      "Tell us what you need. We assess your situation and recommend the right service — no obligation, no jargon.",
    icon: "messages",
  },
  {
    step: 2,
    title: "Share documents",
    description:
      "We send a simple checklist. You upload your documents securely — we handle the rest of the paperwork.",
    icon: "file-text",
  },
  {
    step: 3,
    title: "We file & follow up",
    description:
      "Our experts prepare, review and file with the authorities, and manage every query or clarification for you.",
    icon: "clipboard",
  },
  {
    step: 4,
    title: "Done & supported",
    description:
      "You receive your certificate or acknowledgement — plus ongoing reminders and support for what comes next.",
    icon: "check",
  },
];
