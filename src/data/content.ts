/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT — single source of truth
 * ─────────────────────────────────────────────────────────────────────────────
 *  ⚠ EVERYTHING BELOW IS PLACEHOLDER SCAFFOLDING.
 *  Replace the values with your real details — the whole site reads from here.
 *  Nothing else needs to change.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "David Kwizera",
  firstName: "David",
  lastName: "Kwizera.",
  role: "Full-Stack Software Engineer",
  location: "Kigali, Rwanda",
  email: "hello@davidkwizera.dev",
  phone: "+250 000 000 000",
  resumeUrl: "#",
  /** Short line shown next to the logo in the navbar. */
  available: "Available for new work",
  meta: {
    title: "David Kwizera — Full-Stack Software Engineer",
    description:
      "Full-stack software engineer building fast, resilient web products — from database schema to the last pixel of motion.",
  },
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
];

export const hero = {
  eyebrow: "This is me",
  /** Rendered as two lines with the accent word highlighted. */
  headlineLines: [
    { text: "I'm David", accent: false },
    { text: "Kwizera.", accent: true },
  ],
  intro:
    "Full-stack engineer and product-minded builder. I take ideas from an empty repository to a shipped, monitorable product — owning the interface, the API and everything in between.",
  ctas: [
    { label: "View selected work", href: "#work", primary: true },
    { label: "Get in touch", href: "#contact", primary: false },
  ],
  socials: [
    { label: "GitHub", handle: "@davidkwizera", href: "https://github.com" },
    { label: "LinkedIn", handle: "in/davidkwizera", href: "https://linkedin.com" },
    { label: "X", handle: "@davidkwizera", href: "https://x.com" },
  ],
  /** Image prompt used to render the hero portrait. */
  portraitPrompt:
    "editorial studio portrait of a confident young Black male software engineer, dark charcoal turtleneck, neutral warm off-white seamless backdrop, soft directional key light, shallow depth of field, 85mm lens, high-end magazine photography, muted warm palette",
};

export const intro = {
  label: "Intro",
  /** Big statement. Use {accent} markers to highlight phrases in the accent colour. */
  statement:
    "I build {products} that hold up in production. Six years turning ambiguous problems into {shipped software} — across fintech, logistics and developer tooling.",
  body: [
    "Today I lead front-end architecture on a multi-tenant platform serving customers in twelve markets. My work sits at the seam between design and infrastructure: design systems that scale, APIs that stay fast under load, and interfaces that feel effortless.",
    "I care about the details nobody asks for — render budgets, query plans, error states, accessibility, the 200ms that decides whether a product feels premium or cheap.",
  ],
  stats: [
    { value: "6+", label: "Years shipping for the web" },
    { value: "40+", label: "Products & features delivered" },
    { value: "12", label: "Markets served in production" },
  ],
};

export const expertise = {
  label: "Expertise",
  title: ["Areas of", "specialisation."],
  items: [
    "Front-End Architecture",
    "Design Systems",
    "Backend & API Design",
    "Database Modelling",
    "Cloud & DevOps",
    "Performance Engineering",
    "Realtime & Streaming",
    "TypeScript Tooling",
    "Testing & Quality",
    "Accessibility (WCAG)",
    "Developer Experience",
    "Product Engineering",
  ],
};

export const about = {
  label: "About",
  kicker: "Engineer · Builder · Product-minded",
  title: ["I ship software that", "earns its place."],
  paragraphs: [
    "I started out writing small tools to make my own life easier, and never really stopped. Today I build products used by thousands of people a day — payment flows, dashboards, and internal platforms where a bad query or a slow render costs real money.",
    "My default is to understand the problem before the solution: talk to the people who feel the pain, sketch the smallest thing that could work, then make it fast, observable and boringly reliable. I write code for the person who maintains it in two years — usually me.",
    "Outside of client work I maintain a handful of open-source packages, mentor junior engineers, and write about pragmatic architecture on my blog.",
  ],
  facts: [
    { k: "Based in", v: "Kigali, Rwanda" },
    { k: "Focus", v: "Full-stack · Platform · DX" },
    { k: "Working style", v: "Async-first, small PRs" },
    { k: "Currently", v: "Open to senior roles" },
  ],
};

export const experience = {
  label: "Experience",
  title: ["A steady climb,", "measured in outcomes."],
  roles: [
    {
      period: "2023 — Present",
      duration: "2 yrs",
      title: "Senior Full-Stack Engineer",
      company: "Northwind Technologies",
      location: "Remote · Europe",
      summary:
        "Lead engineer on a multi-tenant SaaS platform. Own the front-end architecture and the service layer behind it, mentoring four engineers along the way.",
      highlights: [
        "Cut largest-contentful-paint across the app from 3.4s to 1.1s with a render-budget programme",
        "Designed the design-system foundation now used by every product team",
        "Introduced contract testing between web and API, dropping release regressions to near zero",
        "Shipped the realtime notification pipeline handling 2M events a day",
      ],
      tags: ["TypeScript", "Next.js", "Node", "PostgreSQL", "AWS"],
    },
    {
      period: "2021 — 2023",
      duration: "2 yrs",
      title: "Full-Stack Developer",
      company: "Kigali Digital Studio",
      location: "Kigali, Rwanda",
      summary:
        "Delivered client platforms end-to-end — from scoping workshops to production deploys — for fintech, logistics and public-sector clients.",
      highlights: [
        "Built a payments dashboard processing $4M in monthly volume",
        "Led the migration of a legacy monolith to a modular service architecture",
        "Established the team's testing and CI conventions from scratch",
      ],
      tags: ["React", "Django", "Stripe", "Docker"],
    },
    {
      period: "2019 — 2021",
      duration: "2 yrs",
      title: "Junior Web Developer",
      company: "Freelance & Contract",
      location: "Remote",
      summary:
        "Learned the craft by shipping — landing pages, e-commerce storefronts and small internal tools for early-stage founders.",
      highlights: [
        "Delivered 25+ websites for small businesses across East Africa",
        "Built a shared component library reused across every project",
      ],
      tags: ["JavaScript", "PHP", "MySQL", "SASS"],
    },
  ],
};

export const skills = {
  label: "Skills",
  title: ["The tools I reach", "for, by default."],
  groups: [
    {
      title: "Languages",
      items: ["TypeScript", "JavaScript", "Python", "SQL", "Go", "HTML / CSS"],
    },
    {
      title: "Frontend",
      items: ["React", "Next.js", "TailwindCSS", "Framer Motion", "Radix UI", "Vite"],
    },
    {
      title: "Backend",
      items: ["Node.js", "NestJS", "Express", "Django", "REST", "GraphQL", "tRPC"],
    },
    {
      title: "Databases",
      items: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Drizzle ORM", "Supabase"],
    },
    {
      title: "Cloud & DevOps",
      items: ["AWS", "Vercel", "Docker", "GitHub Actions", "Terraform", "Sentry"],
    },
    {
      title: "Tools & Platforms",
      items: ["Git", "Figma", "Storybook", "Playwright", "Vitest", "Linear"],
    },
  ],
};

export const work = {
  label: "Selected Work",
  title: ["Things I've built", "and shipped."],
  lead: "A selection of products, platforms and experiments. Every one of these is live — click through and poke at it.",
  projects: [
    {
      index: "01",
      name: "Ledgerly",
      category: "Fintech · Payments",
      description:
        "A subscription billing platform for African SaaS startups. Multi-currency invoicing, dunning flows and a real-time revenue dashboard built to survive month-end spikes.",
      stack: ["Next.js", "NestJS", "PostgreSQL", "Stripe"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      imagePrompt:
        "dark editorial product shot of a fintech dashboard interface floating on a deep charcoal background, crisp UI cards, coral orange accent highlights, cinematic soft lighting, high-end tech marketing photography",
      imageSize: "landscape_4_3",
    },
    {
      index: "02",
      name: "Fleetline",
      category: "Logistics · Realtime",
      description:
        "Fleet tracking and dispatch for last-mile delivery. Live vehicle positions streamed over WebSockets with route optimisation and an offline-first driver app.",
      stack: ["React", "Go", "Redis", "PostGIS"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      imagePrompt:
        "cinematic dark map interface with glowing route lines and moving vehicle markers, teal and coral data visualisation on charcoal background, editorial tech photography",
      imageSize: "landscape_4_3",
    },
    {
      index: "03",
      name: "Draftbook",
      category: "Developer Tooling",
      description:
        "A documentation platform that turns Markdown into a versioned, searchable knowledge base. Ships with an MDX editor, typed API reference generation and instant search.",
      stack: ["Next.js", "MDX", "Algolia", "Vercel"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      imagePrompt:
        "minimal warm off-white editorial photograph of a documentation interface on a laptop screen, soft daylight, shallow depth of field, muted beige and charcoal palette, premium product photography",
      imageSize: "landscape_4_3",
    },
    {
      index: "04",
      name: "Northwind Design System",
      category: "Design Systems",
      description:
        "The component library and token architecture underpinning every product at Northwind. One source of truth across web, docs and internal tooling.",
      stack: ["TypeScript", "Radix", "Storybook", "Turborepo"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      imagePrompt:
        "abstract editorial photograph of modular geometric UI components arranged in a grid, warm off-white and charcoal, coral accent shape, studio lighting, minimalist design-system visual",
      imageSize: "landscape_4_3",
    },
    {
      index: "05",
      name: "Signal",
      category: "Experiment · AI",
      description:
        "A real-time sentiment dashboard for product teams — streaming customer feedback into live, searchable themes with anomaly alerts.",
      stack: ["Next.js", "Python", "Elasticsearch", "Kafka"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      imagePrompt:
        "dark futuristic analytics dashboard with streaming waveforms and coral highlighting, deep charcoal background, cinematic glow, editorial technology photography",
      imageSize: "landscape_4_3",
    },
  ],
};

export const contact = {
  label: "Let's Talk",
  title: ["Let's build something", "worth shipping."],
  paragraphs: [
    "I'm open to **senior full-stack** and **platform engineering** roles, and to focused consulting engagements where a product needs to get faster, cleaner or simply shipped.",
    "If you're building something ambitious and need someone who can hold both the architecture and the details — say hello. I reply to everyone.",
  ],
  channels: [
    { label: "Email", value: "hello@davidkwizera.dev", href: "mailto:hello@davidkwizera.dev" },
    { label: "GitHub", value: "github.com/davidkwizera", href: "https://github.com" },
    { label: "LinkedIn", value: "linkedin.com/in/davidkwizera", href: "https://linkedin.com" },
    { label: "Location", value: "Kigali, Rwanda", href: "#" },
  ],
  primaryCta: { label: "Email me", href: "mailto:hello@davidkwizera.dev" },
};

export const footer = {
  note: "Designed & built from scratch.",
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "X", href: "https://x.com" },
    { label: "Email", href: "mailto:hello@davidkwizera.dev" },
  ],
};
