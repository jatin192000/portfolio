export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Java", "Python"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["Node.js", "NestJS", "React", "Express.js", "Socket.IO", "FCM"],
  },
  {
    category: "Architecture & Security",
    items: [
      "Microservices Architecture",
      "Clean Architecture",
      "REST API Design",
      "RBAC",
      "ABAC",
    ],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "AWS (EC2, S3, Lambda, ECS, CloudWatch)",
      "Docker",
      "Jenkins",
      "CI/CD",
      "Git",
    ],
  },
  {
    category: "Testing & Monitoring",
    items: [
      "Jest (Unit & Integration Testing)",
      "Sentry",
      "Grafana",
      "Logging & Observability",
    ],
  },
  {
    category: "Others",
    items: [
      "Content Moderation Systems",
      "Text Classification",
      "Real-Time Systems",
      "Performance Optimization",
    ],
  },
];
