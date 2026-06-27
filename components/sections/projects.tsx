import { ExternalLink } from "lucide-react";
import Link from "next/link";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projects } from "@/content/projects";

export function ProjectsSection() {
  return (
    <SectionWrapper
      id="projects"
      title="Featured Projects"
      subtitle="Production systems with measurable impact."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <Card
            key={project.name}
            className="group overflow-hidden border-border/80 bg-card/60 transition-colors hover:border-accent/40 hover:bg-card"
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle className="text-xl">
                    <Link
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                    >
                      {project.name}
                      <ExternalLink className="size-4 opacity-60 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </CardTitle>
                  <CardDescription className="mt-1 font-mono text-xs">
                    {project.period}
                  </CardDescription>
                  <Link
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block font-mono text-xs text-muted-foreground transition-colors hover:text-accent"
                  >
                    {project.url.replace(/^https?:\/\//, "")}
                  </Link>
                </div>
              </div>
              <p className="pt-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-border/80 bg-muted/40 px-3 py-3"
                  >
                    <p className="text-lg font-bold text-accent">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2 leading-relaxed">
                    <span className="text-accent">→</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
