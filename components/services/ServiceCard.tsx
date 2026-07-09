import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { Badge, Card, Icon } from "@/components/ui";

interface ServiceCardProps {
  service: Service;
}

/** A single service tile — links through to the detail page. */
export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card interactive highlight className="group h-full">
      <Link
        href={`/services/${service.slug}`}
        className="flex h-full flex-col gap-5 p-6 focus-visible:outline-none sm:p-7"
      >
        <div className="flex items-start justify-between gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-royal-500/10 text-royal-200 transition-colors duration-500 group-hover:bg-royal-500/20 group-hover:text-white">
            <Icon name={service.icon} size={22} />
          </span>
          {service.popular ? <Badge tone="accent">Popular</Badge> : null}
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold text-white">{service.title}</h3>
          <p className="text-sm leading-relaxed text-foreground-muted">
            {service.tagline}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          {service.startingPrice ? (
            <span className="text-sm text-foreground-subtle">
              From{" "}
              <span className="font-semibold text-foreground">
                {formatCurrency(service.startingPrice)}
              </span>
            </span>
          ) : (
            <span className="text-sm text-foreground-subtle">Get a quote</span>
          )}
          <span className="flex items-center gap-1 text-sm font-medium text-royal-300 transition-colors group-hover:text-white">
            Learn more
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </span>
        </div>
      </Link>
    </Card>
  );
}
