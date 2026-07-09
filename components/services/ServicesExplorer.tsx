"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { Service, ServiceCategory, ServiceCategoryMeta } from "@/types";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui";
import { ServiceCard } from "./ServiceCard";

interface ServicesExplorerProps {
  services: readonly Service[];
  categories: readonly ServiceCategoryMeta[];
}

type Filter = ServiceCategory | "all";

/** Filterable, animated grid of all services. */
export function ServicesExplorer({ services, categories }: ServicesExplorerProps) {
  const [active, setActive] = useState<Filter>("all");

  const filtered = useMemo(
    () =>
      active === "all"
        ? services
        : services.filter((service) => service.category === active),
    [active, services],
  );

  const tabs: { id: Filter; label: string; icon?: string }[] = [
    { id: "all", label: "All services" },
    ...categories.map((category) => ({
      id: category.id as Filter,
      label: category.label,
      icon: category.icon,
    })),
  ];

  return (
    <div>
      {/* Category filter */}
      <div
        role="tablist"
        aria-label="Filter services by category"
        className="mask-fade-x flex flex-wrap justify-center gap-2"
      >
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(tab.id)}
              className={cn(
                "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300",
                isActive
                  ? "border-royal-400/50 bg-royal-500/15 text-white"
                  : "border-white/10 bg-white/[0.02] text-foreground-muted hover:border-white/20 hover:text-white",
              )}
            >
              {tab.icon ? <Icon name={tab.icon} size={15} /> : null}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((service) => (
            <motion.div
              key={service.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
