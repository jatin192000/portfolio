"use client";

import { ArrowDown, Download, Mail } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { GitHubIcon, LinkedInIcon } from "@/components/icons/social";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const roles = [
  "Backend Systems",
  "Microservices",
  "Production APIs",
  "Real-time Platforms",
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < current.length) {
            setDisplayText(current.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 1800);
          }
        } else if (displayText.length > 0) {
          setDisplayText(current.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      },
      isDeleting ? 40 : 80,
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="relative flex min-h-screen items-center pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="mb-4 font-mono text-sm text-accent">
            Software Engineer · Backend · Microservices
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl sm:leading-[1.1]">
            {siteConfig.name}
          </h1>
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
            Building scalable backends, microservices, and production-grade
            systems.
          </p>
          <p className="mt-4 min-h-[2rem] font-mono text-base text-foreground/80 sm:text-lg">
            <span className="text-accent">&gt;</span> {displayText}
            <span className="ml-0.5 inline-block h-5 w-2 animate-pulse bg-accent align-middle" />
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#projects">
                View Projects
                <ArrowDown className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contact">Contact</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={siteConfig.resumePath} download>
                <Download className="size-4" />
                Resume
              </a>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
            >
              <GitHubIcon className="size-4" />
              {siteConfig.social.github}
            </Link>
            <Link
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
            >
              <LinkedInIcon className="size-4" />
              {siteConfig.social.linkedin}
            </Link>
            <a
              href={siteConfig.links.email}
              className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
            >
              <Mail className="size-4" />
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
