import { Mail, MapPin } from "lucide-react";
import Link from "next/link";

import { GitHubIcon, LinkedInIcon } from "@/components/icons/social";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const socialLinks = [
  {
    label: "GitHub",
    value: siteConfig.social.github,
    href: siteConfig.links.github,
    icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    value: siteConfig.social.linkedin,
    href: siteConfig.links.linkedin,
    icon: LinkedInIcon,
  },
];

function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
      {children}
    </div>
  );
}

export function ContactSection() {
  return (
    <SectionWrapper
      id="contact"
      title="Get in Touch"
      subtitle="Open to interesting backend roles, collaborations, and challenging systems work."
    >
      <div className="space-y-4">
        <div className="flex flex-col gap-5 rounded-xl border border-border bg-card/50 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <IconBox>
              <Mail className="size-4" />
            </IconBox>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <a
                href={siteConfig.links.email}
                className="mt-1 block text-lg font-medium text-foreground transition-colors hover:text-accent"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
          <Button asChild size="lg" className="w-full shrink-0 sm:w-auto">
            <a href={siteConfig.links.email}>Get in touch</a>
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-border bg-card/50 p-5 transition-colors hover:border-accent/40 hover:bg-card"
              >
                <IconBox>
                  <Icon className="size-4" />
                </IconBox>
                <div>
                  <p className="text-sm text-muted-foreground">{link.label}</p>
                  <p className="mt-1 font-medium text-foreground">{link.value}</p>
                </div>
              </Link>
            );
          })}

          <div className="flex items-center gap-4 rounded-xl border border-border bg-card/50 p-5">
            <IconBox>
              <MapPin className="size-4" />
            </IconBox>
            <div>
              <p className="text-sm text-muted-foreground">Location</p>
              <p className="mt-1 font-medium text-foreground">
                {siteConfig.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
