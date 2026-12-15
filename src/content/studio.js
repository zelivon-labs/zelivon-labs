// Studio-wide brand info, navigation, contact links and metadata.
// Pure data only (no JSX, no asset imports): this file is also imported by functions/api/health.js.

export const studio = {
  name: "Zelivon Labs",
  tagline: "Independent AI & Edge Systems Engineering Studio",
  thesis:
    "Safety boundaries and privacy-first architecture come before generative AI.",
  description:
    "Zelivon Labs is an independent product and research studio founded in Odisha, India—building practical, lightweight software for everyday phones, low-bandwidth networks and free public access.",
  companyStory: [
    "Zelivon Labs operates as a focused parent organization overseeing independent software divisions: Swasth AI for multilingual public health guidance, TeamSpace for calm team collaboration, and Tiny Brain for free, compact AI assistance.",
    "Started independently with zero outside funding, the studio proves that careful architecture and clear restraint can outperform bloated software. Each product is built around real-world constraints—ordinary smartphones, patchy mobile internet, strict privacy boundaries and zero user paywalls.",
  ],
  siteUrl: "https://zelivon-labs.pages.dev",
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

  // Primary navigation. The owner console (/control) is intentionally not listed here.
  nav: [
    { label: "Projects", href: "/#divisions", type: "projects" },
    { label: "Company", href: "/company" },
    { label: "Journal", href: "/journal" },
    { label: "Founder", href: "/founder" },
  ],

  // The Zelivon Standard: engineering pillars shown on the Company page.
  // icon: any Lucide icon name registered in src/lib/icons.jsx
  pillars: [
    {
      icon: "KeyRound",
      title: "Server-Side Isolation",
      body:
        "Sensitive configuration and access credentials remain strictly on the server. Public client bundles never expose private credentials or internal service paths.",
    },
    {
      icon: "ShieldCheck",
      title: "Deterministic Safety First",
      body:
        "Rule-based safety checks, content boundaries and sandboxed evaluators run before any generative system is invoked. Deterministic rules lead; generation assists.",
    },
    {
      icon: "RadioTower",
      title: "Lightweight & Low-Bandwidth Design",
      body:
        "Built for everyday phones, slow mobile connections and modest memory budgets, using device-side image resizing, local storage and offline-capable guides.",
    },
  ],

  security: {
    summary:
      "Zelivon Labs maintains a privacy-first, server-isolated security standard across all repositories and deployed applications.",
    guarantees: [
      "Private configuration and server credentials are never committed to Git or bundled into client code.",
      "Database access enforces strict row-level permissions and server-verified authentication where applicable.",
      "Edge endpoints enforce strict Content-Security-Policy, X-Frame-Options: DENY and X-Content-Type-Options: nosniff.",
      "This website is read-only. It has no sign-up, no login and no forms, and it stores nothing about visitors.",
    ],
    reporting:
      "Please do not open a public GitHub issue for security vulnerabilities. Report them privately by email with the subject line [SECURITY] <Repository> - <Short Summary>, including the affected repository or endpoint, steps to reproduce and potential impact.",
    responseTarget: "We aim to acknowledge reports within 48 hours.",
  },

  // Owner console defaults (public data only).
  control: {
    githubCacheMinutes: 15,
    extraRepos: ["zelivon-labs"],
  },
};

export const githubUrl = (path = "") => `https://github.com/${path}`;
