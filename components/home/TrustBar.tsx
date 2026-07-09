import { services } from "@/lib/content";
import { Icon } from "@/components/ui";

/**
 * Infinite marquee of service capabilities — reinforces breadth of offering.
 * Uses a CSS-only animation (duplicated track) so it needs no client JS.
 */
export function TrustBar() {
  const items = services.slice(0, 12);
  const track = [...items, ...items];

  return (
    <section
      aria-label="Our capabilities"
      className="relative border-y border-white/5 bg-white/[0.02] py-6"
    >
      <p className="mb-5 text-center text-xs font-medium uppercase tracking-[0.25em] text-foreground-subtle">
        Complete compliance under one roof
      </p>

      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee gap-3 pr-3">
          {track.map((service, index) => (
            <span
              key={`${service.slug}-${index}`}
              className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-foreground-muted"
            >
              <Icon name={service.icon} size={15} className="text-royal-300" />
              {service.title}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
