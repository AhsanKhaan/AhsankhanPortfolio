// GitHub contributions and agentic-AI work.
// The contribution and pull-request counts and the per-quarter chart come from
// data/githubStats.json: commits read from the git history of the major projects in
// data/majorProjects.json (semester and practice repos are left out), refreshed monthly by
// .github/workflows/github-stats.yml (scripts/fetch-github-stats.mjs). Everything else
// comes from each project's own README.
import stats from "./githubStats.json";
import { roundDown } from "@/lib/githubStats";

const sinceYear = stats.since.slice(0, 4);

export const githubStats = [
  { value: roundDown(stats.commits + stats.pullRequests), label: `Contributions to major projects since ${sinceYear}` },
  { value: roundDown(stats.pullRequests), label: `Pull requests since ${sinceYear}, each through CI checks` },
  { value: "21", label: "Claude Code agents in one gated pipeline" },
  { value: "9", label: "CI/CD workflows guarding a single template" },
];

// Commits per quarter across the major projects, oldest first.
export const contributionActivity: { quarter: string; commits: number }[] = stats.quarters;

// When the numbers were last refreshed, for the "Updated" line on the page.
export const statsUpdated = {
  live: stats.source === "git-history",
  repos: stats.repos,
  label: new Date(stats.generatedAt).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }),
};

export const githubAchievements = [
  { name: "Pull Shark", detail: "Opened pull requests that were merged" },
  { name: "Quickdraw", detail: "Closed an issue or pull request within minutes of opening" },
  { name: "YOLO", detail: "Merged a pull request without a review" },
  { name: "Arctic Code Vault Contributor", detail: "Code preserved in the 2020 GitHub Archive Program" },
];

export type RepoStatus = "Shipped" | "Pre-launch" | "Public repo" | "Private repo" | "In progress";

export interface FeaturedRepo {
  name: string;
  kicker: string;
  status: RepoStatus;
  summary: string;
  highlights: string[];
  stack: string[];
  metrics: { value: string; label: string }[];
  // Only set for work that can be opened by a visitor. Private repositories carry no link.
  link?: { href: string; label: string };
  // Screenshots or mockups of the product (public/assets/projects/...), first one leads.
  mockups?: { src: string; alt: string }[];
}

export const featuredRepos: FeaturedRepo[] = [
  {
    name: "AK Site Kit",
    kicker: "Agentic SEO site factory",
    status: "Private repo",
    summary:
      "A template that turns keyword research into a search-ready content website. A team of Claude Code agents does the work, deterministic scripts decide when each stage has passed, and the owner approves the idea, the design and every launch.",
    highlights: [
      "21 specialised agents, one per stage: orchestrator, competitor recon, keyword researcher, content strategist, designer, coder, code reviewer, SecOps reviewer, SEO and AI-search auditors, AdSense gatekeeper and DevSecOps deployer",
      "Automated code review on every change: the pipeline stops until the reviewer's verdict is PASS for that exact commit",
      "9 GitHub Actions workflows: CI, gitleaks and npm audit, CodeQL, Lighthouse CI, OWASP ZAP scans on previews, OpenSSF Scorecard and daily live checks",
      "Cloudflare Pages and Workers deploys that run only after the owner's GO for the exact commit",
      "Hooks block secrets, pushes to main and skipped checks before a tool runs, and every gate result lands in a ledger",
    ],
    stack: ["Claude Code", "Next.js", "TypeScript", "GitHub Actions", "Cloudflare Pages", "Cloudflare Workers", "Lighthouse CI", "CodeQL", "OWASP ZAP", "Playwright"],
    metrics: [
      { value: "21", label: "agents" },
      { value: "9", label: "workflows" },
      { value: "21", label: "merged PRs" },
    ],
  },
  {
    name: "Calculator Porch",
    kicker: "Programmatic SEO product",
    status: "Pre-launch",
    summary:
      "A calculator site in the calculator.net class: free calculators for math, money, building, food and everyday life, built on a config-driven engine and shipped as a static export.",
    highlights: [
      "Config-driven calculator engine: a new calculator is a validated config, not a new page of code",
      "Programmatic SEO families gated by search demand, with keyword clustering and build-enforced cannibalization rules",
      "FAQ markup, llms.txt and a link graph that keeps every page within two clicks of home",
      "120+ unit tests, 25 end-to-end tests and an axe WCAG 2.2 accessibility harness run before every release",
      "Release gate that blocks publishing until each calculator cites at least two sources",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Zod", "Vitest", "Playwright", "Cloudflare Pages"],
    metrics: [
      { value: "100+", label: "commits" },
      { value: "27", label: "merged PRs" },
      { value: "18", label: "agents" },
    ],
    link: { href: "https://calculatorporch.com", label: "calculatorporch.com" },
  },
  {
    name: "CIP-2026",
    kicker: "Backend architecture",
    status: "Public repo",
    summary:
      "Commodity Intelligence Platform: live gold, silver, copper, crypto and currency rates for the US, UK, Pakistan, India and the Gulf. Architected for 1 million monthly users on roughly $25 a month of infrastructure.",
    highlights: [
      "Write path on a Hetzner Cloud VPS: BullMQ job queues on local Redis under PM2 ingest metals every 60 seconds and crypto over a Binance WebSocket, with a fallback price provider",
      "Read path that never touches the price API: Cloudflare CDN and WAF, Next.js ISR, Upstash Redis with a 30-second TTL, then MongoDB time-series collections",
      "1-minute, 1-hour and 1-day candle aggregation jobs feeding TradingView-style charts",
      "Admin CMS behind Clerk MFA with a 4-stage publishing workflow, expiring preview URLs and a JSON-LD editor",
      "Pino structured logging to MongoDB with PII redaction, plus Vitest, Playwright and fast-check property tests",
    ],
    stack: ["Next.js 16", "TypeScript", "BullMQ", "Redis", "MongoDB", "Hetzner VPS", "Cloudflare", "Clerk MFA", "Pino", "Vitest"],
    metrics: [
      { value: "1M", label: "MAU design target" },
      { value: "60s", label: "price ingest" },
      { value: "~$25", label: "monthly infra" },
    ],
    link: { href: "https://github.com/AhsanKhaan/cip-2026", label: "github.com/AhsanKhaan/cip-2026" },
  },
  {
    name: "Social Media Downloader",
    kicker: "Media downloader web app",
    status: "Shipped",
    summary:
      "A free, no-sign-up downloader for public posts on TikTok, X, Instagram, Facebook, Reddit, Pinterest, Threads and more: paste a link, preview it, and save the video, the sound or every photo. I built it solo, from design and frontend to the edge backend, DevOps and SEO.",
    highlights: [
      "Next.js 16 static export on Cloudflare Workers Static Assets, with a Worker answering the API, so it runs on Cloudflare's free tier with no server to maintain",
      "Video in original quality, MP3 with title, artist and cover art written into the file, photo carousels as single images or one ZIP, slideshows rendered to MP4, several links at once and subtitles",
      "Installable PWA: Android's share sheet sends a link straight to the app, in 5 languages including right-to-left Arabic",
      "Private by design: public posts only, files streamed rather than stored, and a found result held in memory for 3 minutes at most",
      "8 GitHub Actions workflows: 2,200+ Vitest tests, Lighthouse CI, CodeQL, Semgrep, Gitleaks and OpenSSF Scorecard on every pull request",
      "About 206 users in the first week with no paid marketing, around 10% of traffic referred by ChatGPT",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Cloudflare Workers", "PWA", "Vitest", "GitHub Actions"],
    metrics: [
      { value: "13+", label: "platforms" },
      { value: "5", label: "languages" },
      { value: "2.2k+", label: "tests" },
    ],
    link: { href: "https://www.socialmediadownloader.app", label: "socialmediadownloader.app" },
    mockups: [
      {
        src: "/assets/projects/social-media-downloader/paste-a-link.webp",
        alt: "Social Media Downloader home page: paste a link to a public post and save it as video, MP3 or photos, free with no sign-up",
      },
      {
        src: "/assets/projects/social-media-downloader/preview-then-choose.webp",
        alt: "TikTok downloader on a phone: the post is previewed first, then saved as MP4 video or MP3 audio",
      },
      {
        src: "/assets/projects/social-media-downloader/install-as-app.webp",
        alt: "Installing Social Media Downloader as an app from the browser: no app store, no account",
      },
      {
        src: "/assets/projects/social-media-downloader/private-by-design.webp",
        alt: "Private by design: public posts only, nothing stored, links held for 3 minutes at most",
      },
    ],
  },
  {
    name: "career-ai",
    kicker: "Agentic automation",
    status: "Public repo",
    summary:
      "A Python command-line pipeline for a job search: it discovers roles from public job-board APIs, scores them against a profile, and prepares a tailored application that a person reviews before anything is submitted.",
    highlights: [
      "Reads Greenhouse, Lever and Ashby job-board APIs directly, with no scraping",
      "Batched scoring and tailored ATS resume generation through the Claude CLI",
      "Playwright fills the application form and pauses before submit, so a human makes the final call",
    ],
    stack: ["Python", "Typer", "Pydantic", "Playwright", "Claude CLI", "pytest"],
    metrics: [
      { value: "8", label: "CLI stages" },
      { value: "0", label: "auto-submits" },
    ],
    link: { href: "https://github.com/AhsanKhaan/career-ai", label: "github.com/AhsanKhaan/career-ai" },
  },
  {
    name: "This portfolio",
    kicker: "Brand system and site",
    status: "Public repo",
    summary:
      "The site you are reading: one set of brand tokens drives the website, the transactional emails and the LinkedIn assets, with a CV that is delivered by a verified email link instead of a public file.",
    highlights: [
      "Token-driven brand system shared by the site, email templates and social images",
      "Gated CV delivery with email validation, disposable-domain blocking and rate limiting",
      "Persona pages, FAQ schema and llms.txt written for both recruiters and AI search",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Nodemailer", "Vercel"],
    metrics: [{ value: "45+", label: "commits" }],
    link: { href: "https://github.com/AhsanKhaan/AhsankhanPortfolio", label: "github.com/AhsanKhaan/AhsankhanPortfolio" },
  },
];

// Earlier work (client projects and the final-year project) in private or legacy repositories. No links on purpose.
export const earlierWork = [
  {
    name: "Multi-vendor pet marketplace",
    year: "2020",
    detail: "Vendor stores, classifieds, appointments, chat and checkout for a multi-vendor marketplace.",
    stack: "PHP, MySQL, JavaScript",
    commits: "225+ commits",
  },
  {
    name: "Canadian real-estate listings plugin",
    year: "2020",
    detail: "Listing search and detail pages fed by the CREA data feed over RETS.",
    stack: "PHP, WordPress, RETS",
    commits: "215+ commits",
  },
  {
    name: "Schef food-service platform",
    year: "2021 to 2022",
    detail: "Restaurant ordering and operations dashboard with order tracking and analytics.",
    stack: "Laravel 8, PHP, MySQL",
    commits: "85+ commits",
  },
  {
    // Final-year project (BS Computer Science, UBIT, University of Karachi): the one academic
    // project on the site, kept on Ahsan's request (AGENTS.md). Commits: the three public
    // VoiceContentSearcher repositories.
    name: "Voice Content Searcher",
    year: "2019 to 2020",
    detail:
      "Final-year project: find what was said inside audio by typing text, a problem most audio apps leave unsolved. I built the Android app that records, plays back and stores voice notes on Firebase as the base for that search.",
    stack: "Java, Android, Firebase",
    commits: "10 commits",
  },
];

export type CapabilityStatus = "Shipped" | "Building";

export const agenticCapabilities: { name: string; tool: string; detail: string; status: CapabilityStatus }[] = [
  {
    name: "Multi-agent pipelines",
    tool: "Claude Code",
    detail:
      "Subagents with one job each, an orchestrator that hands work between them, and a script that decides whether a stage passed.",
    status: "Shipped",
  },
  {
    name: "Guardrails and approvals",
    tool: "Claude Code hooks",
    detail:
      "Pre-tool hooks that block secrets and pushes to main, approvals pinned to a file hash, and deploys that wait for a GO on the exact commit.",
    status: "Shipped",
  },
  {
    name: "Agentic SEO and content",
    tool: "Claude Code skills",
    detail:
      "Keyword maps with one page per keyword, content briefs, an on-page SEO gate in every build and a separate AI-search review.",
    status: "Shipped",
  },
  {
    name: "Automated code review",
    tool: "Claude Code and CI",
    detail:
      "A reviewer agent reads each change before a pull request, alongside CodeQL, gitleaks, Lighthouse CI and OWASP ZAP in GitHub Actions.",
    status: "Shipped",
  },
  {
    name: "Vendor-neutral agents",
    tool: "OpenAI Codex, Gemini CLI, Qwen Code",
    detail:
      "Agent rules and skills authored once in AGENTS.md form and generated for each coding agent, so a pipeline is not tied to one vendor.",
    status: "Building",
  },
  {
    name: "LLM features in products",
    tool: "Claude and OpenAI APIs",
    detail:
      "Calling the Claude and OpenAI SDKs from Next.js route handlers: streaming, tool use, structured output and error handling.",
    status: "Building",
  },
];

export const pipelineStages = ["Idea", "Recon", "Keywords", "Content", "Design", "Build", "Review", "Your GO", "Live"];

export const agentLog = [
  { agent: "orchestrator", line: "stage keyword-map started" },
  { agent: "keyword-researcher", line: "1 keyword mapped to 1 page" },
  { agent: "gate", line: "keyword-map PASS, written to ledger" },
  { agent: "code-reviewer", line: "verdict PASS for this commit" },
  { agent: "secops-reviewer", line: "no secrets, no high findings" },
  { agent: "owner", line: "GO received, deploying to Cloudflare" },
];
