// Studio-wide brand info, navigation, contact links and metadata.
// Pure data only (no JSX, no asset imports): this file is also imported by functions/api/health.js.

export const studio = {
  name: "Zelivon Labs",
  tagline: "Independent AI & Edge Systems Engineering Studio",
  thesis:
    "Safety boundaries, privacy rules, and lightweight performance come first, before we add generative AI features.",
  description:
    "Zelivon Labs is an independent product and research studio in Odisha, India, building simple, lightweight software for everyday phones, slow mobile networks, and free public access.",
  companyStory: [
    "Zelivon Labs works as a parent studio over three focused software divisions: Swasth AI for multilingual public health guidance, TeamSpace for calm team collaboration, and Tiny Brain for free, lightweight AI assistance.",
    "Operating as an independent technology studio, Zelivon Labs focuses on building dependable tools around real constraints such as everyday smartphones, slow mobile data, strict privacy rules, and open public access.",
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

  // Primary navigation.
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
      title: "Server-Side Protection",
      body:
        "Sensitive settings, private keys, and access checks stay strictly on the server. Public browser code never holds secret credentials or internal service paths.",
    },
    {
      icon: "ShieldCheck",
      title: "Safety Comes First",
      body:
        "Fixed safety rules, content boundaries, and verified reference checks run before any AI-generated response is used. Clear rules lead; generation assists.",
    },
    {
      icon: "RadioTower",
      title: "Built for Everyday Devices",
      body:
        "Software is designed for regular smartphones, slow mobile connections, and modest memory limits, using device-side image resizing, compact storage, and offline guides.",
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
};

export const githubUrl = (path = "") => `https://github.com/${path}`;
