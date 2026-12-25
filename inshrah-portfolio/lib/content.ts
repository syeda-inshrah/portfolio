/**
 * Single source of truth for all public content and links.
 * Everything here is taken from the owner's verified CV and the master spec.
 * Do not add claims, metrics or links that the owner has not confirmed.
 */

export const profile = {
  fullName: "Syeda Inshrah Khatoon",
  brand: "INSHRAH",
  headline: "AI Engineer & Full-Stack Developer",
  tagline: "Building intelligent, scalable, real-world solutions.",
  location: "Karachi, Pakistan",
  founderOf: "Axonvia",
  copyrightYear: 2026,
  about:
    "I'm Syeda Inshrah Khatoon, an AI engineer and full-stack developer based in Karachi, Pakistan. I build agentic AI applications, multi-agent workflows and end-to-end digital products with a focus on practical business automation. As the founder of Axonvia, I bring together AI engineering, web development and systems thinking to turn ideas into useful software.",
} as const;

export const links = {
  // Proposed public email from the spec. Confirm with owner before public release.
  email: "syedainshrahkhatoon@gmail.com",
  github: "https://github.com/syeda-inshrah",
  linkedin: "https://www.linkedin.com/in/syedainshrahkhatoon/",
  agency: "https://www.axonviaai.com/",
  /**
   * Public resume PDF. `null` until the owner supplies an approved public
   * version (without phone number or private details). When set, drop the
   * file in /public/resume/ and point this at it, e.g. "/resume/Syeda_Inshrah_Resume.pdf".
   */
  resume: null as string | null,
} as const;

/**
 * Portrait cutout. `null` until the owner supplies an approved transparent
 * WebP/PNG. While null, the hero shows a clearly labelled placeholder.
 * Example: { src: "/images/portrait.webp", width: 900, height: 1200 }
 */
export const portrait: { src: string; width: number; height: number } | null = {
  // Owner-supplied transparent PNG cut-out (alpha preserved; Next/Image serves WebP/AVIF with alpha).
  src: "/images/portrait.png",
  width: 1278,
  height: 1230,
};

export const nav = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export type Project = {
  id: string;
  title: string;
  type: string;
  status?: string;
  summary: string;
  features: string[];
  stack: string[];
  /** Live URL; null means none published yet. */
  url: string | null;
  urlLabel: string;
  /** Repository URL only if the owner provides it for this exact project. */
  repo: string | null;
  /** Display host for the screen frame. */
  host: string;
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
    /**
     * "contain" shows the whole screenshot inside the 16:10 screen (for images
     * whose important content spans the full width); `matte` fills the spare
     * space. Default "cover" fills the screen, anchored to the top.
     */
    fit?: "cover" | "contain";
    matte?: string;
  } | null;
  note?: string;
};

export const projects: Project[] = [
  {
    id: "axonvia",
    title: "Axonvia",
    type: "AI automation agency website",
    summary:
      "The website for my AI automation agency: business automation services, an integrated AI chatbot, lead capture and a PostgreSQL-backed content management system.",
    features: [
      "Business automation service pages",
      "Integrated AI chatbot",
      "Lead capture",
      "PostgreSQL-backed CMS with authentication and content management",
    ],
    stack: ["Next.js", "PostgreSQL", "Drizzle ORM"],
    url: "https://www.axonviaai.com/",
    urlLabel: "Visit axonviaai.com",
    repo: null,
    host: "axonviaai.com",
    image: {
      src: "/images/projects/axonvia.webp",
      width: 1280,
      height: 800,
      alt: "Axonvia homepage with the headline “Less busywork. More business.” beside a wireframe network sphere.",
    },
  },
  {
    id: "aurel-estates",
    title: "Aurel Estates",
    type: "Luxury real estate portfolio demo",
    status: "Portfolio demo — deployment pending",
    summary:
      "A fictional luxury Texas real estate site built as a portfolio demo: property discovery with filters, an AI concierge, viewing requests, lead capture, an admin dashboard and an automation workflow.",
    features: [
      "Property discovery and filters",
      "AI concierge (demo)",
      "Viewing requests and lead capture",
      "Admin dashboard",
      "Automation workflow (demo / test configuration)",
    ],
    stack: [],
    url: null,
    urlLabel: "Deployment pending",
    repo: null,
    host: "aurel-estates",
    image: {
      src: "/images/projects/aurel-estates.webp",
      width: 1875,
      height: 855,
      alt: "Aurel Estates homepage: the headline “Beyond a property. A place to belong.” over a stone villa with arched loggia and garden at dusk.",
      fit: "contain",
      matte: "#17251f",
    },
    note: "Aurel Estates is a fictional brand created for this demo. It is not client work, and its emails, AI and automation flows are not running in production.",
  },
  {
    id: "speckit",
    title: "SpecKit Hackathon",
    type: "Full-stack task management app",
    summary:
      "A full-stack task manager built for a spec-driven development hackathon. Signed-in users create, update and organise their tasks.",
    features: [
      "Create, update and organise tasks",
      "User authentication",
      "Next.js frontend with a FastAPI backend",
      "PostgreSQL persistence",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL"],
    url: "https://speckit-hackathon-srha.vercel.app/",
    urlLabel: "Open the live app",
    repo: null,
    host: "speckit-hackathon-srha.vercel.app",
    image: {
      src: "/images/projects/speckit.webp",
      width: 1280,
      height: 800,
      alt: "SpecKit task app landing page with the headline “Organize Your Life, One Task at a Time”.",
    },
  },
];

export type SkillGroup = { id: string; label: string; tools: string[] };

export const skills: SkillGroup[] = [
  {
    id: "agentic",
    label: "Agentic AI",
    tools: [
      "OpenAI Agents SDK",
      "Claude API",
      "MCP",
      "Tool calling",
      "Multi-agent orchestration",
    ],
  },
  {
    id: "fullstack",
    label: "Full-Stack",
    tools: ["TypeScript", "Next.js", "React", "Python", "FastAPI", "REST APIs"],
  },
  {
    id: "data",
    label: "Data & Auth",
    tools: [
      "SQL",
      "PostgreSQL",
      "Neon",
      "Supabase",
      "Drizzle ORM",
      "Authentication",
      "RBAC",
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Deployment",
    tools: ["Docker", "Docker Compose", "Vercel"],
  },
  {
    id: "cloudnative",
    label: "Cloud-Native Systems",
    tools: ["Kubernetes (Minikube, Helm)", "Dapr", "Kafka", "Redpanda"],
  },
  {
    id: "aidev",
    label: "AI-assisted Development",
    tools: ["Claude Code", "Kiro", "Spec-driven development (training)"],
  },
];

export type Role = {
  title: string;
  org: string;
  place?: string;
  dates: string;
  details: string[];
};

export const experience: Role[] = [
  {
    title: "AI Engineer",
    org: "Airev",
    place: "Karachi",
    dates: "Aug 2026 – Oct 2026",
    details: [
      "Built RevenueOS, a real estate sales workflow for lead qualification, property recommendations, appointment booking and human handoff.",
      "Integrated WhatsApp inquiries with Google Calendar booking and developed a CRM-data-powered chatbot.",
      "Migrated CRM data from Supabase to Neon PostgreSQL and built role-based interfaces for administrators and users.",
    ],
  },
  {
    title: "AI & Full-Stack Developer",
    org: "Freelance",
    dates: "Jan 2023 – Present",
    details: [
      "Developed web applications and AI integrations with Next.js, FastAPI, Claude API and OpenAI SDK.",
      "Implemented authentication, database integrations and cloud deployments for e-commerce and business workflows.",
    ],
  },
  {
    title: "Full-Stack Developer Intern",
    org: "Leader's BPO",
    dates: "2025 · 3 months",
    details: [
      "Built Next.js, React and TypeScript features and connected them to backend services.",
    ],
  },
];

export const education: { title: string; detail: string }[] = [
  {
    title: "Governor Initiative for Artificial Intelligence and Computing (GIAIC)",
    detail:
      "Agentic AI Development — Completed. Certificate received. Full-Stack Web Development — Completed.",
  },
  {
    title: "Anthropic Academy",
    detail: "Claude API development, Claude Code and AI fluency training.",
  },
  {
    title: "Bahria College Karachi",
    detail: "Higher Secondary Certificate, 2022–2024.",
  },
  { title: "Shahadat-ul-Aaliyah", detail: "Islamic Studies, 2023." },
];

// The homepage retains the original three featured projects.
export const allProjects: Project[] = [
  projects[0],
  { ...projects[1], stack: ["Next.js", "React", "TypeScript"] },
  {
    id: "velora-commerce",
    title: "Velora Commerce",
    type: "E-commerce storefront",
    status: "Local demo",
    summary: "A home and lifestyle store with a shopping assistant and a shared inventory for the storefront and admin dashboard.",
    features: ["Product catalogue and shopping assistant", "Cart and simulated checkout", "Order management and stock tracking"],
    stack: ["Next.js", "TypeScript", "PGlite"],
    host: "Velora Commerce",
    image: { src: "/images/projects/velora.webp", width: 1440, height: 900, alt: "Velora storefront featuring a desk lamp, ceramics and the headline Things for the whole day." },
    url: null, repo: null, urlLabel: "Local demo",
    note: "Velora is a fictional store. Checkout takes no payment and orders are not shipped.",
  },
  {
    id: "aurel-crm",
    title: "Aurel CRM",
    type: "Real estate sales pipeline",
    status: "Local demo",
    summary: "Aurel Pipeline gives a real estate team one record for each inquiry, from initial qualification through follow-up and viewing appointments.",
    features: ["Inquiry capture and qualification", "Lead history and pipeline board", "Follow-up and viewing schedules"],
    stack: ["Next.js", "TypeScript", "Drizzle ORM"],
    host: "Aurel Pipeline",
    image: { src: "/images/projects/crm.webp", width: 1440, height: 2351, alt: "Aurel Pipeline homepage showing the inquiry process and example Texas properties." },
    url: null, repo: null, urlLabel: "Local demo",
    note: "This CRM demonstration uses fictional properties, contacts and messages.",
  },
  projects[2],
];
