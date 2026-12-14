// Studio-wide brand info, navigation, contact links and metadata.
// Pure data only (no JSX, no asset imports): this file is also imported by functions/api/health.js.

export const studio = {
  name: "Zelivon Labs",
  tagline: "Independent AI & Edge Systems Engineering Studio",
  thesis:
    "Deterministic safety and strict secret isolation come before generative AI.",
  description:
    "Zelivon Labs is an independent product and research studio building practical, zero-trust software engineered for everyday hardware, low-bandwidth networks and near-zero infrastructure cost.",
  siteUrl: "", // Set to the production URL once deployed (e.g. a pages.dev or custom domain). Leave empty until then.
  copyrightYear: 2026,

  brand: {
    logo: "/brand/zelivon-logo.webp",
    logoPng: "/brand/zelivon-logo.png",
    mark: "/brand/zelivon-mark.webp",
    markPng: "/brand/zelivon-mark.png",
  },

  contact: {
    email: "zelivonlabs@gmail.com",
    githubOrg: "zelivon-labs",
    githubFounder: "AsutoshMishra-Engineer",
    linkedinUrl: "", // Optional. Paste a full https://www.linkedin.com/... URL to show it; empty hides it.
  },

  // Primary navigation. Anchors point at sections on the home page.
  // The owner console (/control) is intentionally not listed here.
  nav: [
    { label: "Projects", href: "/#divisions", type: "projects" },
    { label: "Standard", href: "/#standard" },
    { label: "Lab Pipeline", href: "/#pipeline" },
    { label: "Journal", href: "/journal" },
    { label: "About", href: "/#founder" },
    { label: "Contact", href: "/#contact" },
  ],

  // The Zelivon Standard: engineering pillars shown on the home page.
  // icon: any Lucide icon name registered in src/lib/icons.jsx
  pillars: [
    {
      icon: "KeyRound",
      title: "Zero Client Secrets",
      body:
        "API keys and service credentials stay in server or edge secret storage. Client bundles ship zero private keys, and every model call goes through an authenticated edge proxy.",
    },
    {
      icon: "ShieldCheck",
      title: "Deterministic Safety Before AI",
      body:
        "Hardcoded red-flag rules, guardrails and sandboxed evaluators run before any generative model is invoked. The model is the last step, never the safety net.",
    },
    {
      icon: "RadioTower",
      title: "Edge & Low-Bandwidth Resilience",
      body:
        "Built for everyday phones, 2G/3G links and modest CPU and RAM budgets, using edge isolates, client-side downscaling and offline-capable fallbacks.",
    },
  ],

  security: {
    summary:
      "Zelivon Labs maintains a zero-trust, zero-client-secrets security standard across all repositories and deployed applications.",
    guarantees: [
      "Zero API keys, service role tokens or signing secrets are committed to Git or bundled into client JavaScript.",
      "Database access enforces PostgreSQL Row Level Security and server-verified JWT authentication where applicable.",
      "Edge proxies and fetchers use fixed allowlists, strict Content-Security-Policy, X-Frame-Options: DENY and X-Content-Type-Options: nosniff.",
      "This website is read-only. It has no sign-up, no login and no forms, and it stores nothing about visitors.",
    ],
    reporting:
      "Please do not open a public GitHub issue for security vulnerabilities. Report them privately by email with the subject line [SECURITY] <Repository> - <Short Summary>, including the affected repository or endpoint, steps to reproduce and potential impact.",
    responseTarget: "We aim to acknowledge reports within 48 hours.",
  },

  // Owner console defaults (public data only, no tokens).
  control: {
    githubCacheMinutes: 15,
    extraRepos: ["zelivon-labs"], // Non-product repos to include in telemetry, e.g. this website.
    dashboards: {
      cloudflare: "https://dash.cloudflare.com/",
      supabase: "https://supabase.com/dashboard/projects",
    },
  },
};

export const githubUrl = (path = "") => `https://github.com/${path}`;
