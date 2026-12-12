export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ganapathy-portfolio.vercel.app";

export const siteConfig = {
  name: "Ganapathy Sundaram G",
  shortName: "Ganapathy",
  initials: "GS",
  role: "Full Stack Developer",
  tagline:
    "I build production-grade web platforms end to end — React and Next.js on the front, NestJS and Prisma behind.",
  summary:
    "Full Stack Developer with 2+ years of experience building scalable, production-grade applications using React JS, Next.js, and NestJS with TypeScript. I have worked across the entire delivery chain — database schema generation, REST APIs, event-driven workflows, and UI — including dynamic schema generation and schema-driven code generation for a low-code application platform.",
  summarySecondary:
    "I care about debugging production issues, optimizing query and API performance, and shipping reliable releases in fast-moving environments.",
  email: "ganapathysundaramg2000@gmail.com",
  phone: "+91 6380206301",
  location: "Tirunelveli, Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/ganapathy-sundaram-g",
  github: "https://github.com/GanapathyVicky",
  resume: "/resume",
  resumePdf: "/Ganapathy-Sundaram-G-Resume.pdf",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "2+", label: "Years building production apps" },
  { value: "Full-stack", label: "Database to UI delivery" },
  { value: "PostgreSQL", label: "Prisma ORM & query tuning" },
  { value: "Low-code", label: "Dynamic schema platform" },
];

export const marqueeItems = [
  "React JS",
  "Next.js",
  "TypeScript",
  "Node.js",
  "NestJS",
  "Hono",
  "PostgreSQL",
  "Prisma ORM",
  "Tailwind CSS",
  "Git",
  "REST APIs",
  "Vercel",
];

export const skillGroups = [
  {
    title: "Frontend",
    icon: "code" as const,
    description: "Reactive, configuration-driven interfaces.",
    skills: ["React JS", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: "server" as const,
    description: "APIs and services built for production.",
    skills: [
      "Node.js",
      "NestJS",
      "Hono",
      "REST API Design",
      "Event-Driven Architecture",
    ],
  },
  {
    title: "Databases",
    icon: "database" as const,
    description: "Relational databases, schema design, and query tuning.",
    skills: ["PostgreSQL", "SQL", "Prisma ORM", "Query Optimization"],
  },
  {
    title: "Auth & Security",
    icon: "shield" as const,
    description: "Secure access and defensible data access.",
    skills: [
      "JWT Authentication",
      "Input Validation",
      "SQL-Injection Prevention",
      "Identifier Validation",
    ],
  },
  {
    title: "Tools & Delivery",
    icon: "wrench" as const,
    description: "The workflow behind reliable releases.",
    skills: ["Git", "GitHub", "Postman", "Turbo Repo", "Vercel"],
  },
];

export const experience = [
  {
    role: "Software Engineer",
    company: "Torus Innovations",
    location: "Tirunelveli, Tamil Nadu",
    period: "Jul 2024 — Oct 2026",
    summary: "Full-stack engineer on a low-code application platform.",
    bullets: [
      "Built dynamic, JSON-config-driven React JS and Next.js components with automated form generation and validation for a low-code platform used across internal product workflows.",
      "Engineered NestJS services that generate and manage Prisma database schemas dynamically, removing hard-coded schema logic and speeding up new-schema setup.",
      "Extended the database code-generation layer to produce Prisma entities, DTOs, and query DTOs from JSON metadata, with foreign-key and unique-key search plus primary-key handling.",
      "Delivered REST APIs and an event-driven workflow system where UI actions trigger configurable backend operations for non-technical users.",
      "Debugged and optimized Prisma queries and TypeScript types, improving type safety and reducing production runtime errors.",
    ],
    tech: [
      "React JS",
      "Next.js",
      "NestJS",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tech: string[];
  href: string | null;
  badge: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "torus-low-code-platform",
    title: "Torus 9 — Low-Code Platform",
    subtitle: "Code-generation gateway",
    description:
      "A NestJS code-generation service that turns JSON metadata into complete, deployable applications — Next.js frontends, NestJS backends, Prisma schemas, REST APIs, and documentation portals.",
    highlights: [
      "Generates production-ready applications from a single metadata model using PostgreSQL and Prisma.",
      "Dynamic Prisma schema and DDL generation with migration support for evolving application data models.",
      "Hybrid Fastify HTTP and TCP microservice architecture with Git repository automation and reusable deployment templates.",
    ],
    tech: [
      "NestJS",
      "TypeScript",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "EJS",
    ],
    href: null,
    badge: "Internal platform",
    featured: true,
  },
  {
    slug: "vezel-db",
    title: "Vezel DB",
    subtitle: "PostgreSQL explorer",
    description:
      "A high-performance Node.js backend for exploring and managing multiple PostgreSQL databases dynamically, with secure query generation.",
    highlights: [
      "Dynamic connection pooling and schema-exploration REST APIs for databases, tables, columns, and relationships.",
      "Optimistic concurrency control using PostgreSQL xmin to prevent conflicting updates.",
      "SQL-injection-safe dynamic query generation with identifier validation to prevent injection attacks.",
    ],
    tech: ["Node.js", "Hono", "TypeScript", "PostgreSQL"],
    href: siteConfig.github,
    badge: "Backend",
  },
  {
    slug: "developer-portfolio",
    title: "Developer Portfolio",
    subtitle: "This website",
    description:
      "A fast, accessible portfolio built with the App Router, TypeScript, and Tailwind CSS, deployed on Vercel with automatic deployments from GitHub.",
    highlights: [
      "Single-page architecture with anchor navigation, scroll reveals, and a responsive mobile menu.",
      "Downloadable PDF resume, SEO metadata, sitemap, robots, and a generated Open Graph image.",
      "No UI framework or icon package — just React, Next.js, and Tailwind for a lean bundle.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    href: siteConfig.github,
    badge: "Frontend",
  },
];

export const education = [
  {
    degree: "Master of Computer Application",
    school: "Francis Xavier Engineering College",
    location: "Tirunelveli, Tamil Nadu",
    period: "2021 — 2023",
  },
  {
    degree: "Bachelor of Computer Science",
    school: "St. Xavier's College",
    location: "Tirunelveli, Tamil Nadu",
    period: "",
  },
];

export const focusAreas = [
  "Full-stack delivery",
  "Dynamic schema generation",
  "Schema-driven code generation",
  "Event-driven workflows",
  "Query and API performance",
  "Production debugging",
];
