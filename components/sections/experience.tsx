import { Briefcase } from "lucide-react";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { experience } from "@/content/experience";

export function ExperienceSection() {
  return (
    <SectionWrapper
      id="experience"
      title="Work Experience"
      subtitle="Building reliable backend systems in production."
    >
      <div className="space-y-8">
        {experience.map((item) => (
          <article
            key={item.company}
            className="relative rounded-xl border border-border bg-card/50 p-6 sm:p-8"
          >
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                  <Briefcase className="size-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-accent">{item.company}</p>
                </div>
              </div>
              <div className="font-mono text-sm text-muted-foreground sm:text-right">
                <p>{item.period}</p>
                <p>{item.location}</p>
              </div>
            </div>
            <ul className="space-y-3 text-muted-foreground">
              {item.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 leading-relaxed">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
