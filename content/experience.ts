export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Cropsly",
    role: "Software Engineer",
    period: "Sep 2022 – Present",
    location: "Zirakpur, India",
    highlights: [
      "Built and maintained microservices-based backend systems to support high-availability and fault-tolerant applications.",
      "Applied clean architecture and SOLID principles to structure modules for better scalability and long-term maintainability.",
      "Implemented automated unit and integration test suites to improve reliability and reduce production regressions.",
      "Worked with product and engineering teams to deliver optimised, production-grade solutions under tight deadlines.",
    ],
  },
];
