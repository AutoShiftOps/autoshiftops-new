/**
 * Content inserted once, the first time the server starts with an empty database
 * (or upgrades a database that still holds the template's sample rows).
 *
 * Version 1 = the Marketplace template's fictional sample content ("Priya Nair").
 * Version 2 = Sudhakar Sajja / AutoShiftOps content from https://autoshiftops.com.
 *
 * All content below is factual: it comes from the public autoshiftops.com site.
 * Projects have NO before/after numbers (the template's metric fields) because none are
 * published; add them in /admin only when you can substantiate them.
 */
import { brand } from "../shared/brand.config";
import type { InsertProject } from "../drizzle/schema";

export const SEED_VERSION = "2";

export const seedProfile = {
  status: "open" as const,
  statusNote:
    "Open to DevOps consulting, AI-tooling collaborations and speaking — I usually reply within 2–3 business days.",
  cvUrl: brand.cv.defaultUrl,
  cvFileName: brand.cv.defaultFileName,
};

/** Slugs of the Marketplace template's sample projects (safe to remove on upgrade). */
export const SAMPLE_V1_SLUGS = [
  "marlow-checkout",
  "fernway-search",
  "tallyhouse-dashboard",
  "pocketclinic-app",
  "northbeam-ci",
  "quietqueue",
];

const cover = (slug: string) => `/work/${slug}-cover.webp`;

export const seedProjects: InsertProject[] = [
  {
    slug: "querytuner",
    title: "QueryTuner",
    tabLabel: "QueryTuner",
    type: "live",
    client: "Live product",
    year: 2025,
    role: "Creator & maintainer",
    summary:
      "A SQL performance analysis tool that catches slow queries before they hit production. Heuristic analysis plus an LLM insights layer, with shareable reports across five SQL dialects.",
    background:
      "Slow, unreviewed SQL kept reaching production. QueryTuner started as a personal frustration and turned into a five-dialect analysis tool with an AI insights layer: paste a query, get the problems and a readable report you can share with the team.",
    roleDetail:
      "I designed and built the product end to end — FastAPI backend, React/Vite frontend, Supabase persistence — and maintain it as the live case study for my MBA dissertation on AI-powered developer tools.",
    changes: [
      "Heuristic analysis of slow queries: scans, joins, indexing and anti-patterns",
      "LLM insights layer explains each finding in plain language",
      "Shareable reports across PostgreSQL, MySQL, Oracle, SQL Server and SQLite",
      "FastAPI backend, React/Vite frontend, Supabase persistence",
    ],
    process: [],
    results: [],
    stack: ["FastAPI", "React", "Supabase", "LLMs"],
    coverImage: cover("querytuner"),
    repoUrl: "https://github.com/AutoShiftOps/querytuner",
    liveUrl: "https://www.querytuner.com/",
    featured: true,
    visible: true,
    sortOrder: 1,
  },
  {
    slug: "spxray",
    title: "SPXray",
    tabLabel: "SPXray",
    type: "live",
    client: "Live product",
    year: 2025,
    role: "Creator & maintainer",
    summary:
      "Stored-procedure analyzer for database migrations — no DB connection needed. Validates T-SQL, PostgreSQL, MySQL and Oracle procedures and flags risk before it becomes downtime.",
    background:
      "Migrations break on stored procedures nobody looked at. SPXray (formerly SP Migration Companion) reads procedure code offline and reports on what will break, so risk shows up before deployment day rather than during it.",
    roleDetail:
      "Built and tested as an AWS hackathon entry: parsing, reporting and an optional AI migration-risk layer powered by HuggingFace Qwen2.5-Coder.",
    changes: [
      "Parses T-SQL, PostgreSQL, MySQL and Oracle procedures without a database connection",
      "Flags risk per procedure before a migration starts",
      "Optional AI migration-risk insights via HuggingFace Qwen2.5-Coder",
      "Generates a readable HTML report",
    ],
    process: [],
    results: [],
    stack: ["Python", "SQL parsing", "HuggingFace"],
    coverImage: cover("spxray"),
    repoUrl: "https://github.com/AutoShiftOps/spxray",
    liveUrl: "https://spxray.querytuner.com/",
    featured: true,
    visible: true,
    sortOrder: 2,
  },
  {
    slug: "firstsignal",
    title: "firstsignal",
    tabLabel: "firstsignal",
    type: "live",
    client: "Live product",
    year: 2025,
    role: "Creator & maintainer",
    summary:
      "Read-only incident triage for logs — finds the first signal, not just the loudest. Works with systemd, Docker and Kubernetes; no account needed.",
    background:
      "During an incident the loudest alert is rarely the cause. firstsignal (formerly incopilot) reads logs over SSH and points at the first signal that started the chain, automating the first 15 minutes of a production incident.",
    roleDetail: "I designed the CLI, the signal-ranking logic and the triage report, and I maintain the open-source repo.",
    changes: [
      "Read-only: runs over SSH against journalctl, Docker or Kubernetes logs",
      "Ranks signals by when they first appeared, not by volume",
      "Pulls context and recent deploys before a human opens a dashboard",
      "No account needed",
    ],
    process: [],
    results: [],
    stack: ["Python", "Kubernetes", "Docker", "systemd"],
    coverImage: cover("firstsignal"),
    repoUrl: "https://github.com/AutoShiftOps/firstsignal",
    liveUrl: "https://firstsignal.autoshiftops.com/",
    featured: true,
    visible: true,
    sortOrder: 3,
  },
  {
    slug: "groundly",
    title: "Tekharyn",
    tabLabel: "Tekharyn",
    type: "live",
    client: "Live product",
    year: 2025,
    role: "Creator & maintainer",
    summary:
      "AI business analysis with cited sources — PESTEL, SWOT, market sizing and a Business Model Canvas grounded in real data, not guesses.",
    background:
      "Business analysis with an LLM is fast and often made up. Tekharyn keeps every claim tied to a source, so a PESTEL, SWOT, market-sizing or Business Model Canvas output can be checked rather than trusted.",
    roleDetail: "I built the analysis framework, the citation layer and the web app.",
    changes: [
      "Four analysis frameworks: PESTEL, SWOT, market sizing and Business Model Canvas",
      "Every claim links to its source",
      "Built for real data, not guesses",
    ],
    process: [],
    results: [],
    stack: ["AI", "Web app", "Research"],
    coverImage: cover("groundly"),
    repoUrl: "https://github.com/AutoShiftOps/groundly-app",
    liveUrl: "https://groundly.autoshiftops.com/",
    featured: false,
    visible: true,
    sortOrder: 4,
  },
  {
    slug: "quizops",
    title: "QuizOps",
    tabLabel: "QuizOps",
    type: "live",
    client: "Live product",
    year: 2025,
    role: "Creator & maintainer",
    summary:
      "Open-source quiz engine for technical certifications and content-linked knowledge checks — questions link back to the notes they test.",
    background:
      "Study material and practice questions usually live apart. QuizOps links each question to the note or lesson it tests, so a wrong answer sends you straight to the part of the material you missed.",
    roleDetail: "I built the engine, the content model and the hosted version.",
    changes: [
      "Quiz engine for technical certifications",
      "Content-linked knowledge checks",
      "Open source on GitHub",
    ],
    process: [],
    results: [],
    stack: ["Open source", "Web app"],
    coverImage: cover("quizops"),
    repoUrl: "https://github.com/AutoShiftOps/quizops",
    liveUrl: "https://quiz.autoshiftops.com/",
    featured: false,
    visible: true,
    sortOrder: 5,
  },
  {
    slug: "alertdecider",
    title: "alertdecider",
    tabLabel: "alertdecider",
    type: "open",
    client: "Open source",
    year: 2025,
    role: "Author & maintainer",
    summary:
      "Alert decision layer that normalizes noisy signals from multiple sources, applies an opinionated rule engine and emits decisions with reasons — designed to cut alert fatigue.",
    background:
      "More monitoring tools meant more alerts, not more clarity. alertdecider turns noisy signals into a small set of decisions, each one carrying the reason it was made.",
    roleDetail: "I wrote the Python CLI, the rule engine and the write-up that explains how it works.",
    changes: [
      "Normalizes signals from multiple alert sources",
      "Applies an opinionated rule engine",
      "Emits decisions with reasons, not just more noise",
      "Ships as a working Python CLI",
    ],
    process: [],
    results: [],
    stack: ["Python", "CLI", "Rule engine"],
    coverImage: cover("alertdecider"),
    repoUrl: "https://github.com/AutoShiftOps/alertdecider",
    liveUrl: "",
    featured: false,
    visible: true,
    sortOrder: 6,
  },
  {
    slug: "audithub",
    title: "AuditHub",
    tabLabel: "AuditHub",
    type: "lab",
    client: "In progress",
    year: 2026,
    role: "Creator",
    summary:
      "GitHub repository health checker — audits repos for the hygiene signals that make open-source projects trustworthy. Work in progress, not released yet.",
    background:
      "Plenty of open-source repositories look finished but lack the basics a stranger needs: a README that explains the project, a license, tests and a security policy. AuditHub checks those signals in one pass.",
    roleDetail: "In the lab. Not released yet.",
    changes: [
      "Audits a GitHub repository's hygiene signals",
      "Reports what makes a project trustworthy to newcomers",
      "In progress — not released",
    ],
    process: [],
    results: [],
    stack: ["GitHub API", "Python"],
    coverImage: cover("audithub"),
    repoUrl: "",
    liveUrl: "",
    featured: false,
    visible: true,
    sortOrder: 7,
  },
];

/**
 * No sample call requests are created: a real portfolio should not open with fictional
 * recruiters in the owner's inbox. (CallStatus and the admin flow are unchanged.)
 */
export function buildSeedCalls(_now = new Date()): never[] {
  return [];
}
