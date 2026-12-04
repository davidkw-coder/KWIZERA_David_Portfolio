/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT — single source of truth
 * ─────────────────────────────────────────────────────────────────────────────
 *  Portfolio content based on Kwizera David's CV.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Kwizera David",
  firstName: "David",
  lastName: "Kwizera.",
  role: "Full Stack Software Developer",
  location: "Kigali, Rwanda",
  email: "kwizeradavid1022@gmail.com",
  phone: "+250 795 410 945",
  /** Short line shown next to the logo in the navbar. */
  available: "Full stack developer",
  meta: {
    title: "Kwizera David | Full Stack Software Developer in Rwanda",
    description:
      "Explore the portfolio of Kwizera David, a Full Stack Software Developer in Kigali, Rwanda, building responsive web applications with React, Next.js, Node.js, Express.js, MySQL and MongoDB.",
  },
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Career", href: "#experience" },
  { label: "Projects", href: "#work" },
  { label: "Tools", href: "#skills" },
];

export const hero = {
  eyebrow: "This is me",
  /** Rendered as two lines with the accent word highlighted. */
  headlineLines: [
    { text: "Full Stack", accent: false },
    { text: "Developer.", accent: true },
  ],
  intro:
    "I build responsive web applications, REST APIs and secure role-based systems with React.js, Next.js, Node.js, Express.js and MySQL.",
  ctas: [
    { label: "View selected work", href: "#work", primary: true },
    { label: "Get in touch", href: "#contact", primary: false },
  ],
  socials: [
    { label: "GitHub", handle: "github.com/davidkw-coder", href: "https://github.com/davidkw-coder" },
    { label: "LinkedIn", handle: "in/kwizera-david", href: "https://linkedin.com/in/kwizera-david-66a029348" },
  ],
};

export const intro = {
  label: "Intro",
  /** Big statement. Use {accent} markers to highlight phrases in the accent colour. */
  statement:
    "I build {full stack web applications} with React, Next.js, Node.js, Express, MySQL and MongoDB — from responsive interfaces and secure APIs to deployment.",
  body: [
    "I have worked with a fellow developer to plan, build and deploy projects across education, recruitment, examinations and retail.",
    "My work includes role based access, REST APIs, responsive interfaces, database validation and testing. I break problems down, share tasks clearly and work through issues to their root cause.",
  ],
  stats: [
    { value: "04", label: "Featured projects" },
    { value: "200+", label: "Orders supported" },
    { value: "20%", label: "Estimated page load improvement" },
  ],
};

export const expertise = {
  label: "Expertise",
  title: ["What I", "build."],
  items: [
    "Full-Stack Web Applications",
    "Responsive Frontend Development",
    "React.js & Next.js Interfaces",
    "REST API Development",
    "Authentication & Authorization",
    "Role-Based Access Control",
    "MySQL & MongoDB Data Models",
    "Real-Time Features with Socket.io",
    "API Security & Validation",
    "Testing & Deployment",
    "Inventory & Order Management",
    "Team-Based Project Delivery",
  ],
};

export const about = {
  label: "About",
  kicker: "Developer · Collaborator · Problem Solver",
  title: ["I build useful", "web applications."],
  paragraphs: [
    "I am a full stack developer building scalable web applications with React.js, Next.js, Node.js, Express.js, MySQL and MongoDB. My experience includes responsive interfaces, REST APIs, authentication and authorization, and cloud deployment.",
    "With a fellow developer, I have delivered projects for e-learning, recruitment, examination management, football content and retail. I have worked across the full development process, from requirements and database design through testing and deployment.",
  ],
  education: {
    title: "Advanced Diploma in Software Development (Level 5)",
    institution: "INTANGO Technical Secondary School · Kigali",
    year: "Graduated 2026",
    coursework: [
      "DevOps",
      "Web Development",
      "Backend Development",
      "Database Systems",
      "Fundamentals of Networking",
      "Systems Design and Analysis",
      "Data Structures and Algorithms",
      "Entrepreneurship",
    ],
  },
  credentials: [
    { title: "Frontend with React.js", issuer: "freeCodeCamp · 2024" },
    { title: "Fullstack", issuer: "Techtonic Africa (TTA)" },
    { title: "Wavumbuzi Entrepreneur Medal", issuer: "Wavumbuzi" },
  ],
  softSkills: [
    "Problem Solving",
    "Critical Thinking",
    "Teamwork",
    "Communication",
    "Adaptability",
    "Time Management",
    "Attention to Detail",
    "Leadership",
    "Analytical Thinking",
    "Creativity",
    "Continuous Learning",
    "Self-Motivation",
    "Organization",
    "Troubleshooting",
    "Interpersonal Skills",
  ],
  facts: [
    { k: "Based in", v: "Kigali, Rwanda" },
    { k: "Education", v: "Advanced Diploma · Level 5" },
    { k: "Graduated", v: "2026 · INTANGO Technical Secondary School" },
    { k: "Languages", v: "English · Kinyarwanda" },
  ],
};

export const experience = {
  label: "Experience",
  title: ["Practical", "experience."],
  roles: [
    {
      period: "Project work",
      duration: "",
      title: "Collaborative Software Development",
      company: "Self-directed projects with a fellow developer",
      location: "Kigali, Rwanda",
      summary:
        "Designed, built and deployed web applications across e-learning, recruitment, examination management and retail.",
      highlights: [
        "Built responsive frontends with React.js and Next.js, plus REST APIs with Node.js and Express.js",
        "Designed MySQL and MongoDB schemas with normalization and validation",
        "Implemented JWT authentication and role-based access control, including file uploads",
        "Worked from requirements through testing and deployment",
      ],
      tags: ["React.js", "Next.js", "Node.js", "Express.js", "MySQL", "MongoDB"],
    },
    {
      period: "Training",
      duration: "",
      title: "Digital Skills Training",
      company: "CLA Intango · Digital Skills for Employment program",
      location: "Mastercard Foundation partnership",
      summary:
        "Training delivered under the Digital Skills for Employment program in partnership with the Mastercard Foundation.",
      highlights: [
        "Coursework covered DevOps, web and backend development, database systems, networking, systems design, data structures and algorithms, and entrepreneurship",
      ],
      tags: ["DevOps", "Web Development", "Backend Development", "Database Systems"],
    },
  ],
};

export const skills = {
  label: "// TOOLSET",
  title: "The tools of the craft",
  featured: ["React.js", "Next.js", "Node.js", "Express.js", "MySQL", "MongoDB"],
  groups: [
    {
      title: "Frontend",
      items: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "Material UI", "Axios", "Responsive Design"],
    },
    {
      title: "Backend",
      items: ["Node.js", "Express.js", "REST APIs", "JWT", "OAuth", "RBAC", "Socket.io", "MVC", "API Security", "Server-Side Validation"],
    },
    {
      title: "Databases",
      items: ["MySQL", "MongoDB", "Firebase", "Redis", "Prisma", "Sequelize", "Mongoose", "Database Design", "SQL Optimization"],
    },
    {
      title: "Tools",
      items: ["Git", "GitHub", "CI/CD", "Postman"],
    },
    {
      title: "Languages",
      items: ["JavaScript", "TypeScript", "PHP", "Python", "SQL"],
    },
  ],
};

export const work = {
  label: "Selected Work",
  title: ["Things I've built", "and shipped."],
  lead: "Two websites I built with responsive interfaces, reusable components and REST API integrations.",
  projects: [
    {
      index: "01",
      name: "Winnaz Official Website",
      category: "Frontend · Sports",
      description:
        "A responsive official website built with HTML, CSS, React.js and Tailwind CSS, using reusable frontend components and layouts for a consistent experience across devices.",
      stack: ["HTML", "CSS", "React.js", "Tailwind CSS"],
      liveUrl: "",
      repoUrl: "",
      image: "winnaz",
    },
    {
      index: "02",
      name: "Silverback Football Official Website",
      category: "Full Stack · Sports",
      description:
        "A full stack football website built with React.js, REST APIs, Express.js and MySQL. It combines responsive interfaces and reusable components with secure backend endpoints and live content integration; page load performance improved by an estimated 20%.",
      stack: ["React.js", "REST APIs", "Express.js", "MySQL"],
      liveUrl: "",
      repoUrl: "",
      image: "silverback",
    },
  ],
};

export const contact = {
  label: "Contact",
  title: ["Get in", "touch."],
  paragraphs: [
    "I am a full stack software developer based in Kigali, Rwanda. For opportunities or project enquiries, contact me by email or connect with me on LinkedIn.",
  ],
  channels: [
    { label: "Email", value: "kwizeradavid1022@gmail.com", href: "mailto:kwizeradavid1022@gmail.com" },
    { label: "GitHub", value: "github.com/davidkw-coder", href: "https://github.com/davidkw-coder" },
    { label: "LinkedIn", value: "linkedin.com/in/kwizera-david-66a029348", href: "https://linkedin.com/in/kwizera-david-66a029348" },
    { label: "Location", value: "Kigali, Rwanda", href: "#" },
  ],
  primaryCta: { label: "Email me", href: "mailto:kwizeradavid1022@gmail.com" },
};

export const footer = {
  note: "Full Stack Software Developer · Kigali, Rwanda.",
  socials: [
    { label: "GitHub", href: "https://github.com/davidkw-coder" },
    { label: "LinkedIn", href: "https://linkedin.com/in/kwizera-david-66a029348" },
    { label: "Email", href: "mailto:kwizeradavid1022@gmail.com" },
  ],
};
