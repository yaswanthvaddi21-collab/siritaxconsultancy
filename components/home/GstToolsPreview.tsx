import { ArrowRight, Calculator, CheckCircle2 } from "lucide-react";
import { Badge, Button, Card, Reveal, Section } from "@/components/ui";

const perks = [
  "Add or remove GST instantly",
  "CGST / SGST / IGST split",
  "All slabs: 5%, 12%, 18%, 28%",
];

/** Home teaser for the free GST calculator tool. */
export function GstToolsPreview() {
  return (
    <Section id="gst-tools" aria-label="Free GST tools" size="wide">
      <Card highlight className="overflow-hidden">
        <div className="grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-5">
            <Badge tone="accent" icon={<Calculator size={13} aria-hidden />}>
              Free tool
            </Badge>
            <Reveal>
              <h2 className="text-display-lg text-white">
                Calculate GST in seconds,{" "}
                <span className="text-gradient-royal">on the house</span>
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-md text-pretty text-base leading-relaxed text-foreground-muted">
                Work out GST-inclusive and exclusive amounts with a clean
                CGST/SGST/IGST breakdown — no sign-up, no cost. Just one of the
                ways we make tax simpler.
              </p>
            </Reveal>

            <ul className="flex flex-col gap-2.5">
              {perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2.5 text-sm text-foreground-muted">
                  <CheckCircle2 size={16} className="text-accent-400" aria-hidden />
                  {perk}
                </li>
              ))}
            </ul>

            <Button
              href="/gst-calculator"
              size="lg"
              className="mt-2"
              trailingIcon={<ArrowRight size={18} aria-hidden />}
            >
              Open GST Calculator
            </Button>
          </div>

          {/* Static preview of the calculator result */}
          <div className="relative" aria-hidden>
            <div className="absolute -inset-4 rounded-4xl bg-gradient-to-tr from-royal-600/20 to-accent-500/10 blur-2xl" />
            <div className="relative glass-strong rounded-4xl p-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground-subtle">Amount (excl. GST)</span>
                <span className="font-semibold text-white">₹10,000</span>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-foreground-subtle">GST rate</span>
                <span className="rounded-full bg-royal-500/15 px-3 py-1 text-xs font-medium text-royal-200">
                  18%
                </span>
              </div>
              <div className="my-5 h-px bg-white/10" />
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-foreground-muted">
                  <span>CGST (9%)</span>
                  <span className="text-white">₹900</span>
                </div>
                <div className="flex justify-between text-foreground-muted">
                  <span>SGST (9%)</span>
                  <span className="text-white">₹900</span>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between rounded-2xl bg-gradient-to-r from-royal-600/30 to-royal-500/10 px-4 py-4">
                <span className="text-sm text-foreground-muted">Total payable</span>
                <span className="text-xl font-semibold text-white">₹11,800</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Section>
  );
}
