import type { Stat } from "@/types";

/** Headline proof-points shown on the home & about pages. */
export const stats: readonly Stat[] = [
  { label: "Clients served", value: 1200, suffix: "+", icon: "users" },
  { label: "Returns filed", value: 8500, suffix: "+", icon: "file-check" },
  { label: "Years of expertise", value: 10, suffix: "+", icon: "award" },
  { label: "Client retention", value: 98, suffix: "%", icon: "trending" },
];
