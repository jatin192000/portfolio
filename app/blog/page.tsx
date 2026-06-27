import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles and notes on backend engineering, systems, and software craft.",
};

export default function BlogPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-4 py-32 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        blog
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Coming soon
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        I&apos;m preparing write-ups on backend systems, microservices, and
        lessons from production. Check back soon.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">Back to home</Link>
        </Button>
        <Button asChild variant="outline">
          <a href={siteConfig.links.email}>Get in touch</a>
        </Button>
      </div>
    </section>
  );
}
