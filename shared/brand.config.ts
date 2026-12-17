/**
 * brand.config.ts — every brand- and business-specific value for this site.
 *
 * Source: https://autoshiftops.com (Sudhakar Sajja). Projects, the status line, the CV
 * file and call requests live in the database: their content is in `server/seed.ts` and is
 * edited from the owner dashboard at /admin. Everything else here is fixed text.
 */

export const brand = {
  /** Person / brand name shown in the nav, titles and the CV card. */
  name: "Sudhakar Sajja",
  shortName: "Sajja",
  /** Initials used where space is tight (admin header, favicon fallback). */
  initials: "SS",

  logo: {
    /** Wordmark used in the nav. null renders the name as a mono text wordmark with a signal dot. */
    wordmark: null as string | null,
    /** Square mark (favicon, admin, small places). */
    mark: "/brand/mark.svg",
    /** PNG versions of the mark for browsers that need bitmap icons. */
    markPng: "/brand/mark-192.png",
    favicon: "/brand/favicon-32.png",
    appleTouchIcon: "/brand/apple-touch-icon.png",
  },

  /** Portrait used in the hero (framed like a terminal window). */
  portrait: {
    src: "/images/sajja-portrait.webp",
    alt: "Sudhakar Sajja in a mauve blazer, smiling",
  },

  /** Hero headline. `accent` is the word(s) painted in the accent color. */
  hero: {
    lineOne: { before: "I build ", accent: "DevOps tools", after: "" },
    lineTwo: "that watch production.",
  },
  tagline: "Application Architect who turns operational pain into shipping products.",
  role: "Application Architect · AI-Powered DevOps",
  city: "Mississauga, Canada",

  /** Labels for the three availability states the owner can pick in /admin. */
  statusLabels: {
    open: "Open to collaborations",
    freelance: "Open to consulting",
    closed: "Not available now",
  },

  about: {
    heading: "Thirteen years of keeping production running.",
    paragraphs: [
      "I'm Sudhakar Sajja, an Application Architect at TechMahindra with 13+ years across DevOps, cloud infrastructure (AWS, GCP, Azure) and — more recently — AI-powered operations tooling.",
      "Most of that time has been spent on the operational side of software: CI/CD pipelines, incident response, observability and the unglamorous work of keeping production systems running. QueryTuner and the other tools on this site come directly out of that — problems I hit repeatedly at work, built into something reusable.",
    ],
  },

  /** Skills shown as tags, grouped. `tone` picks the code-highlight color. */
  skills: [
    { group: "Cloud", tone: "cyan", items: ["AWS", "GCP", "Azure"] },
    { group: "Platform", tone: "amber", items: ["Kubernetes", "Terraform", "Docker", "CI/CD"] },
    { group: "Code & AI", tone: "magenta", items: ["Python", "SQL", "LLMs & GenAI", "Observability"] },
  ] as const,

  /** Work history shown next to the CV card. */
  experience: [
    { years: "Now", title: "Application Architect", org: "TechMahindra" },
    { years: "2026", title: "MBA, Digital Transformation (final semester)", org: "BITS Pilani" },
    { years: "Ongoing", title: "Creator & maintainer", org: "QueryTuner and the AutoShiftOps tools" },
  ],

  /** Credentials with verified badge links. */
  credentials: [
    {
      name: "Professional Cloud Architect",
      issuer: "Google Cloud",
      image: "/certs/gcp-professional-cloud-architect.png",
      url: "https://www.credly.com/badges/f756784c-e756-44c1-85ce-c423f07a27b3",
    },
    {
      name: "Professional ML Engineer",
      issuer: "Google Cloud",
      image: "/certs/gcp-professional-ml-engineer-trimmed.png",
      url: "https://www.credly.com/badges/49cc5a2f-7c2b-4706-b8fe-c5a2614c9f97/public_url",
    },
    {
      name: "Solutions Architect – Associate",
      issuer: "AWS",
      image: "/certs/aws-solutions-architect-associate.png",
      url: "https://cp.certmetrics.com/amazon/en/public/verify/credential/cf91a180c36147f99bfd056919e572ac",
    },
    {
      name: "Associate Cloud Engineer",
      issuer: "Google Cloud",
      image: "/certs/gcp-associate-cloud-engineer.png",
      url: "https://www.credly.com/badges/b28162fe-b141-45c6-a54f-1ee2db7d7a01",
    },
    {
      name: "Generative AI Leader",
      issuer: "Google Cloud",
      image: "/certs/gcp-generative-ai-leader.png",
      url: "https://www.credly.com/badges/151124da-1473-435f-97cf-29e686fa5dc7",
    },
  ],

  /** Curated writing highlights; unmatched legacy articles have no direct destination. */
  writing: {
    allUrl: "https://autoshiftops.com/blog/",
    allLabel: "Visit AutoShiftOps Blog",
    posts: [
      {
        title: "CPU-Only LLM Inference Explained: Quantization, GGUF, and llama.cpp",
        href: "https://autoshiftops.com/blog/2025/12/28/cpu-only-llm-inference-explained/",
        date: "2025-12-28",
        minutes: 3,
        tag: "AI",
      },
      {
        title: "Best Practices for Developing AI Agents",
        href: "https://autoshiftops.com/blog/2025/12/27/best-practices-for-developing-ai-agents/",
        date: "2025-12-27",
        minutes: 9,
        tag: "AI",
      },
      {
        title: "New Relic to ServiceNow Incident Automation (Lab Guide)",
        href: "https://autoshiftops.com/blog/2025/12/22/new-relic-to-service-now-incident-automation/",
        date: "2025-12-22",
        minutes: 5,
        tag: "Incident Response",
      },
      {
        title: "Building an AI Incident Copilot: Automating the First 15 Minutes of a Production Incident",
        href: "https://autoshiftops.com/blog/2025/11/29/ai-incident-copilot/",
        date: "2025-11-29",
        minutes: 1,
        tag: "Incident Response",
      },
      {
        title: "Building an AI-Powered Stock Trading Bot in Python",
        href: "https://autoshiftops.com/blog/2025/11/20/Building-ai-agents-using-python-for-stocktrade/",
        date: "2025-11-20",
        minutes: 2,
        tag: "AI",
      },
      {
        title: "Designing an Alert Decision Layer (with a Working CLI in Python)",
        href: "https://autoshiftops.com/monitoring/alerting/python/2025/07/26/alert-decision-layer-cli-python.html",
        date: "2025-07-26",
        minutes: 6,
        tag: "SRE",
      },
    ],
  },

  /** Project types used by the filter chips. Projects in the database use these ids. */
  projectTypes: [
    { id: "live", label: "Live products" },
    { id: "open", label: "Open source" },
    { id: "lab", label: "In the lab" },
  ],

  contact: {
    email: "sajja.sudhakararao@gmail.com",
    linkedin: "https://www.linkedin.com/in/sajjasudhakararao",
    github: "https://github.com/AutoShiftOps",
    youtube: "https://youtube.com/@sajjasudhakararao",
    devto: "https://dev.to/sajjasudhakararao",
    medium: "https://medium.com/@sajjasudhakarrao",
    dzone: "https://dzone.com/users/5524033/sajjasudhakararao.html",
    patreon: "https://www.patreon.com/cw/Autoshiftops",
    substack: "https://sajjas.substack.com/",
    /** Default video-call link the owner can paste when confirming a call (none on file yet). */
    meetingLink: "",
  },

  /** 15-minute call booking. Times are in `timeZone`; visitors see them in their own zone. */
  calls: {
    durationMinutes: 15,
    /** 1 = Monday … 7 = Sunday */
    weekdays: [1, 2, 3, 4, 5],
    times: ["10:00", "10:30", "11:30", "13:30", "14:00", "15:30", "16:30"],
    daysAhead: 12,
    /** Earliest bookable slot, in hours from now. */
    minNoticeHours: 12,
  },

  locale: "en-CA",
  timeZone: "America/Toronto",
  currency: "CAD",

  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sajjasudhakararao" },
    { label: "GitHub", href: "https://github.com/AutoShiftOps" },
    { label: "YouTube", href: "https://youtube.com/@sajjasudhakararao" },
  ],

  /** Theme colors become CSS variables (written into the page by the brand-html plugin in vite.config.ts).
   *  AutoShiftOps ink-and-signal palette: deep ink background, signal green for "good / live", blue for actions. */
  theme: {
    bgFrom: "#0B0F14",
    bgMid: "#0E141C",
    bgTo: "#121922",
    glass: "#0F1A24",
    ink: "#E7EDF2",
    inkMuted: "#8B9AA7",
    cyan: "#4FD1A5",
    amber: "#4F8DFD",
    magenta: "#B392F0",
  },
  fonts: {
    display: "Space Grotesk",
    body: "Inter",
    mono: "JetBrains Mono",
    /** Google Fonts stylesheet loaded in client/index.html. */
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap",
  },

  seo: {
    title: "Sudhakar Sajja | Application Architect & AI-Powered DevOps",
    description:
      "Sudhakar Sajja is a Mississauga-based Application Architect building AI-powered DevOps and cloud automation tools, with 13+ years of experience.",
    siteName: "AutoShiftOps",
    canonicalUrl: "https://autoshiftops.com/",
    ogImage: "https://autoshiftops.com/brand/mark-512.png",
    keywords: [
      "Sudhakar Sajja",
      "Application Architect",
      "AI-powered DevOps",
      "cloud automation",
      "DevOps tools",
      "AWS",
      "Google Cloud Platform",
    ],
  },

  /** Default CV shipped with the site (the owner can upload a new one in /admin). */
  cv: {
    defaultUrl: "/cv/sudhakar-sajja-resume.pdf",
    defaultFileName: "Sudhakararao_Sajja_Resume.pdf",
    pages: 2,
  },

  /** Where database-backed content lives. */
  seedFile: "server/seed.ts",
} as const;

export type Brand = typeof brand;
export type ProjectTypeId = (typeof brand.projectTypes)[number]["id"];
export type StatusKey = keyof typeof brand.statusLabels;
export type Tone = "cyan" | "amber" | "magenta";

export const statusKeys = Object.keys(brand.statusLabels) as StatusKey[];

export function projectTypeLabel(id: string): string {
  return brand.projectTypes.find(t => t.id === id)?.label ?? id;
}
