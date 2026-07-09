import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/content";
import { Card, Section, SectionHeading, StaggerContainer, StaggerItem } from "@/components/ui";
import { StarRating } from "@/components/shared";

/** Client testimonials grid. */
export function TestimonialsSection() {
  return (
    <Section id="testimonials" aria-label="Client testimonials" size="wide">
      <SectionHeading
        eyebrow="Client stories"
        eyebrowIcon={<Star size={13} aria-hidden />}
        title={
          <>
            Loved by businesses across{" "}
            <span className="text-gradient-royal">Andhra Pradesh</span>
          </>
        }
        description="Don't take our word for it — here's what proprietors, founders and professionals say about working with us."
      />

      <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <StaggerItem key={testimonial.name} className="h-full">
            <Card highlight className="flex h-full flex-col gap-5 p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <StarRating rating={testimonial.rating} />
                <Quote size={22} className="text-white/10" aria-hidden />
              </div>

              <p className="flex-1 text-pretty text-sm leading-relaxed text-foreground-muted">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3 border-t border-white/10 pt-5">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-royal-500 to-royal-700 text-sm font-semibold text-white">
                  {testimonial.initials}
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                  <p className="text-xs text-foreground-subtle">
                    {testimonial.role}
                    {testimonial.company ? `, ${testimonial.company}` : ""} ·{" "}
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </Card>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
