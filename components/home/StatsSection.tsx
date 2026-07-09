import { stats } from "@/lib/content";
import { Card, Icon, Section, StaggerContainer, StaggerItem } from "@/components/ui";
import { AnimatedCounter } from "@/components/shared";

/** Animated proof-point counters. */
export function StatsSection() {
  return (
    <Section spacing="compact" aria-label="Our impact by the numbers">
      <StaggerContainer className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <StaggerItem key={stat.label}>
            <Card highlight className="h-full p-6 text-center sm:p-8">
              <span className="mx-auto mb-4 grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-royal-500/10 text-royal-200">
                <Icon name={stat.icon} size={20} />
              </span>
              <p className="text-3xl font-semibold text-white sm:text-4xl">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </p>
              <p className="mt-1.5 text-sm text-foreground-muted">{stat.label}</p>
            </Card>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
