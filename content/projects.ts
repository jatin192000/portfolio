export type ProjectItem = {
  name: string;
  period: string;
  url: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
  featured?: boolean;
};

export const projects: ProjectItem[] = [
  {
    name: "RunHotel",
    period: "Oct 2022 – Present",
    url: "https://runhotel.io",
    description:
      "Scalable hotel booking, inventory, and management platform built with NestJS and Node.js.",
    highlights: [
      "Google Hotel Centre integration for Hotel Ads and Free Booking Links.",
      "Real-time dynamic pricing engine based on demand, seasonality, and booking trends.",
      "OTA channel manager syncing availability and pricing across multiple platforms.",
      "Automated hotel website provisioning and deployment pipeline.",
    ],
    metrics: [
      { label: "Search traffic", value: "50×" },
      { label: "Revenue uplift", value: "40%" },
      { label: "Faster onboarding", value: "90%" },
    ],
    tags: ["NestJS", "Node.js", "PostgreSQL", "Redis", "AWS"],
    featured: true,
  },
  {
    name: "Momio",
    period: "Aug 2024 – Sep 2025",
    url: "https://momio.me",
    description:
      "AI-powered social content platform with intelligent moderation, ranking, and personalised delivery.",
    highlights: [
      "AI content moderation pipelines reducing manual review workload.",
      "Intelligent post categorisation and engagement-based ranking systems.",
      "Personalised content delivery with age-appropriate filtering.",
      "Backend services designed for fairness, scalability, and low latency.",
    ],
    metrics: [
      { label: "Reported content", value: "−76%" },
      { label: "Content visibility", value: "+45%" },
    ],
    tags: ["Node.js", "Python", "ML Pipelines", "Real-time Systems"],
    featured: true,
  },
];
