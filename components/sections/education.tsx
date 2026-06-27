import { GraduationCap } from "lucide-react";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { education } from "@/content/education";

export function EducationSection() {
  return (
    <SectionWrapper
      id="education"
      title="Education"
      subtitle="Academic foundation in computer applications."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {education.map((item) => (
          <article
            key={item.degree}
            className="flex gap-4 rounded-xl border border-border bg-card/50 p-6"
          >
            <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
              <GraduationCap className="size-5" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{item.degree}</h3>
              <p className="mt-1 text-muted-foreground">{item.institution}</p>
              <p className="mt-2 font-mono text-sm text-accent">{item.period}</p>
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
