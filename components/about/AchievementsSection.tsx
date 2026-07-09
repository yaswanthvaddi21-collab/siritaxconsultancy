import { achievements } from "@/lib/content";
import { Card, Icon, Section, StaggerContainer, StaggerItem } from "@/components/ui";

/** Milestone / achievement stat band. */
export function AchievementsSection() {
  return (
    <Section spacing="compact" aria-label="Our achievements" size="wide">
      <StaggerContainer className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {achievements.map((achievement) => (
          <StaggerItem key={achievement.label}>
            <Card className="h-full p-5 text-center">
              <span className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-royal-500/10 text-royal-200">
                <Icon name={achievement.icon} size={18} />
              </span>
              <p className="text-2xl font-semibold text-white">{achievement.value}</p>
              <p className="mt-1 text-xs text-foreground-subtle">{achievement.label}</p>
            </Card>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
