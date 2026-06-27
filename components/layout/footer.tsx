import Link from "next/link";

import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-semibold text-foreground">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {siteConfig.location} · {siteConfig.email}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-accent"
          >
            GitHub
          </Link>
          <Link
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-accent"
          >
            LinkedIn
          </Link>
          <Link
            href="/blog"
            className="text-muted-foreground transition-colors hover:text-accent"
          >
            Blog
          </Link>
        </div>
      </div>
    </footer>
  );
}
