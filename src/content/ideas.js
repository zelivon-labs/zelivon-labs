// Future Lab Ideas & R&D Pipeline.
// Nothing here is shipped. Every item must carry one of the three stages below.
//
// Fields
//   title    Short name
//   stage    "Exploring" | "Planned" | "In Research"
//   area     Related division or "Studio"
//   summary  One or two sentences on what is being explored and why
//   icon     Lucide icon name registered in src/lib/icons.jsx

export const stages = ["Exploring", "Planned", "In Research"];

export const ideas = [
  {
    title: "Uptime History for the Studio",
    stage: "Planned",
    area: "Studio",
    icon: "Activity",
    summary:
      "Keep a public, zero-cost record of endpoint health over time by extending the existing zero-secret GitHub Actions health check, instead of showing only the current state.",
  },
  {
    title: "Shared Zero-Secret Edge Proxy Template",
    stage: "Exploring",
    area: "Studio",
    icon: "Network",
    summary:
      "Extract the authenticated edge proxy pattern used by Swasth AI and TeamSpace into one reusable Cloudflare Worker template for future divisions.",
  },
  {
    title: "Smaller On-Device Tiny Brain Builds",
    stage: "In Research",
    area: "Tiny Brain",
    icon: "Cpu",
    summary:
      "Study how far the engine's memory footprint can drop for low-end hardware while keeping the deterministic layers intact.",
  },
  {
    title: "Zelivon Search (Shared Edge Search Division)",
    stage: "Planned",
    area: "Studio",
    icon: "Network",
    summary:
      "Separate the 12-domain zero-API-key search router into a standalone search UI and shared JSON API powering Tiny Brain, TeamSpace and Swasth AI.",
  },
  {
    title: "More Languages for Swasth AI",
    stage: "Exploring",
    area: "Swasth AI",
    icon: "Languages",
    summary:
      "Evaluate which additional Indian languages the current speech and retrieval stack could support beyond Odia, Hindi and English.",
  },
];
