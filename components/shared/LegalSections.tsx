import { CheckCircle2 } from "lucide-react";
import type { LegalSection } from "@/lib/content/legal";

/** Renders a list of legal-document sections with consistent typography. */
export function LegalSections({ sections }: { sections: readonly LegalSection[] }) {
  return (
    <div className="flex flex-col gap-10">
      {sections.map((section) => (
        <section key={section.heading}>
          <h2 className="text-xl font-semibold text-white">{section.heading}</h2>
          <div className="mt-3 flex flex-col gap-3">
            {section.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-pretty text-sm leading-relaxed text-foreground-muted sm:text-base">
                {paragraph}
              </p>
            ))}
          </div>
          {section.bullets && section.bullets.length > 0 ? (
            <ul className="mt-4 grid gap-2.5">
              {section.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm text-foreground-muted sm:text-base">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent-400" aria-hidden />
                  {bullet}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
}
