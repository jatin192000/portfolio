import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { skills } from "@/content/skills";

export function SkillsSection() {
  return (
    <SectionWrapper
      id="skills"
      title="Skills & Stack"
      subtitle="Technologies I use to ship reliable backend systems."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-border bg-card/50 p-6"
          >
            <h3 className="mb-4 font-mono text-sm font-semibold text-accent">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Badge key={item} variant="secondary">
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
