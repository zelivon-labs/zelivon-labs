// Product divisions. Add a new object to `projects` and it renders automatically in the
// divisions grid, the /projects/:id deep-dive, the hero status pill, /api/health and /control.
// Pure data only (no JSX, no asset imports): this file is also imported by functions/api/health.js.
//
// Field reference
//   id            URL slug used by /projects/:id (lowercase, dashes)
//   status.tone   "live" | "source" | "beta" | "research"   (controls badge colour)
//   links.live    Production URL, or null if there is no public deployment. Null links are never rendered.
//   links.apk     Optional Android download URL, or null.
//   repo          "owner/name" on GitHub. Used for links and GitHub telemetry in /control.
//   icon          Lucide icon name registered in src/lib/icons.jsx
//   pipeline      Ordered stages for the architecture flow diagram. kind: client | safety | edge | data | ai | output
//   dashboards    Which owner dashboards apply in /control: { cloudflare: bool, supabase: bool }

export const projects = [
  {
    id: "swasth-ai",
    name: "Swasth AI",
    division: "Public Health & Clinical Triage Division",
    icon: "HeartPulse",
    status: { label: "Live", tone: "live" },
    tagline: "Trilingual voice and multimodal medical triage for low-bandwidth India.",
    summary:
      "A progressive web app for medical triage in Odia, Hindi and English, with voice, text and image input, a deterministic emergency circuit breaker and offline first-aid protocols.",
    problem:
      "Medical guidance in rural Odisha has to work in local languages, on low-end phones and on weak networks, and it must never let a generative model delay an emergency response.",
    links: {
      live: "https://swasth-ai.pages.dev",
      repo: "https://github.com/zelivon-labs/SWASTH-AI-",
      apk: null,
    },
    repo: "zelivon-labs/SWASTH-AI-",
    metrics: [
      { value: "0 ms", label: "Deterministic emergency circuit breaker" },
      { value: "607", label: "WHO/ICMR clinical embeddings (pgvector)" },
      { value: "141", label: "Passing automated Node tests" },
      { value: "~INR 0.04", label: "Designed cost per consultation" },
    ],
    stack: [
      "Cloudflare Pages Functions",
      "Supabase pgvector",
      "Gemini 2.5 Flash Lite",
      "Groq Llama 3.3 70B (failover)",
      "Sarvam Bulbul V3",
      "MeitY Bhashini",
    ],
    specs: [
      { label: "Languages", value: "Odia, Hindi, English (voice and text)" },
      { label: "Input modes", value: "Voice, text and image (multimodal)" },
      { label: "Edge runtime", value: "Cloudflare Pages Functions" },
      { label: "Clinical retrieval", value: "Supabase pgvector, 607 WHO/ICMR clinical embeddings" },
      { label: "Primary model", value: "Gemini 2.5 Flash Lite" },
      { label: "Failover model", value: "Groq Llama 3.3 70B" },
      { label: "Speech", value: "Sarvam Bulbul V3 and MeitY Bhashini" },
      { label: "Emergency path", value: "0 ms deterministic circuit breaker with 108/112 SOS GPS dispatch" },
      { label: "Image pipeline", value: "Client-side canvas downscaling, 12 MB to under 350 KB" },
      { label: "Offline", value: "10 offline first-aid protocols" },
      { label: "Records", value: "Client-side ABDM FHIR-ready PDF slip, under 50 KB" },
      { label: "Targets", value: "~INR 0.04 per consultation, under 3 s latency (design targets)" },
      { label: "Test suite", value: "141 passing automated Node tests" },
    ],
    pipeline: [
      {
        kind: "client",
        title: "Trilingual Input",
        detail:
          "Voice, text or image in Odia, Hindi or English. Images are downscaled on the device with canvas, from up to 12 MB to under 350 KB, before upload.",
      },
      {
        kind: "safety",
        title: "Emergency Circuit Breaker",
        detail:
          "Deterministic red-flag rules run before any model call, as a 0 ms circuit breaker. An emergency match skips AI entirely and offers 108/112 SOS with GPS dispatch.",
      },
      {
        kind: "edge",
        title: "Edge Functions",
        detail:
          "Cloudflare Pages Functions hold all provider credentials server-side. The browser never sees an API key.",
      },
      {
        kind: "data",
        title: "Clinical Retrieval",
        detail:
          "Supabase pgvector search over 607 WHO/ICMR clinical embeddings grounds answers in reference material.",
      },
      {
        kind: "ai",
        title: "Guarded Generation",
        detail:
          "Gemini 2.5 Flash Lite with Groq Llama 3.3 70B failover, wrapped in anti-steroid dermatology guardrails.",
      },
      {
        kind: "output",
        title: "Speech & Records",
        detail:
          "Sarvam Bulbul V3 and MeitY Bhashini speech output, plus a client-side ABDM FHIR-ready PDF slip under 50 KB.",
      },
    ],
    security: [
      "Emergency detection is deterministic and runs before any model call.",
      "Anti-steroid dermatology guardrails constrain generated advice.",
      "Provider API keys live only in Cloudflare edge secrets, never in the client bundle.",
      "10 first-aid protocols remain available offline.",
    ],
    disclaimer:
      "Swasth AI provides informational triage guidance only. It is not a medical diagnosis, prescription or substitute for a qualified clinician. In an emergency, call 108 or 112 immediately.",
    dashboards: { cloudflare: true, supabase: true },
  },
  {
    id: "teamspace",
    name: "TeamSpace",
    division: "Zero-Trust Collaboration & Operations Division",
    icon: "UsersRound",
    status: { label: "Live", tone: "live" },
    tagline: "Zero-trust team chat, private drive, tasks and attendance, on web and Android.",
    summary:
      "A collaboration workspace with column-hardened PostgreSQL RLS, signed private file storage, server-enforced task states, push notifications and a native Android app.",
    problem:
      "Small teams need chat, files, tasks and attendance in one place without trusting the client: every permission must be enforced by the database and every secret kept on the server.",
    links: {
      live: "https://teamspace204.working-ai.workers.dev",
      repo: "https://github.com/zelivon-labs/Team-Space",
      apk: "https://github.com/zelivon-labs/Team-Space/releases/latest",
    },
    repo: "zelivon-labs/Team-Space",
    metrics: [
      { value: "6-state", label: "Server-enforced task lifecycle" },
      { value: "300 s", label: "Signed URL lifetime for private files" },
      { value: "0", label: "Client-exposed secrets" },
      { value: "v1.0.1", label: "Native Kotlin Android APK" },
    ],
    stack: [
      "React 18.3",
      "Vite 6.4",
      "Cloudflare Workers",
      "Supabase PostgreSQL 15",
      "W3C Web Push (VAPID)",
      "Google FCM HTTP v1",
      "Kotlin (Android)",
    ],
    specs: [
      { label: "Frontend", value: "React 18.3 + Vite 6.4" },
      { label: "Edge runtime", value: "Cloudflare Workers" },
      { label: "Database", value: "Supabase PostgreSQL 15 with column-hardened RLS" },
      { label: "File storage", value: "Private team-files bucket, 300 s signed URLs" },
      { label: "Web notifications", value: "W3C Web Push (VAPID)" },
      { label: "Android notifications", value: "Google FCM HTTP v1" },
      { label: "Android app", value: "Native Kotlin APK, v1.0.1-android" },
      { label: "Tasks", value: "6-state server-enforced lifecycle" },
      { label: "Announcements", value: "Mandatory sign-off" },
      { label: "Attendance", value: "Leader-exclusive audits" },
      { label: "AI", value: "Authenticated /api/ai LPU proxy, zero client-exposed secrets" },
    ],
    pipeline: [
      {
        kind: "client",
        title: "Web & Android Clients",
        detail:
          "React 18.3 + Vite 6.4 web app and a native Kotlin Android APK (v1.0.1-android).",
      },
      {
        kind: "edge",
        title: "Cloudflare Workers",
        detail:
          "Edge API layer, including the authenticated /api/ai LPU proxy. Secrets stay in Worker environment bindings.",
      },
      {
        kind: "safety",
        title: "Column-Hardened RLS",
        detail:
          "Supabase PostgreSQL 15 Row Level Security restricts access per row and per column, so the database enforces permissions even if a client misbehaves.",
      },
      {
        kind: "data",
        title: "Private Storage",
        detail:
          "Files live in a private team-files bucket and are only reachable through signed URLs that expire after 300 s.",
      },
      {
        kind: "ai",
        title: "Workflow Engine",
        detail:
          "6-state server-enforced task lifecycle, mandatory-signoff announcements and leader-exclusive attendance audits.",
      },
      {
        kind: "output",
        title: "Push Delivery",
        detail:
          "W3C Web Push (VAPID) for browsers and Google FCM HTTP v1 for the Android app.",
      },
    ],
    security: [
      "Column-hardened PostgreSQL RLS enforces access inside the database.",
      "Private storage with 300 s signed URLs; no public file links.",
      "Task state transitions are enforced on the server, not the client.",
      "The /api/ai proxy requires authentication and exposes zero secrets to the client.",
    ],
    disclaimer: null,
    dashboards: { cloudflare: true, supabase: true },
  },
  {
    id: "tiny-brain",
    name: "Tiny-Brain 2.0",
    division: "Core AI & Deterministic Inference Research Division",
    icon: "BrainCircuit",
    status: { label: "Edge & Local Engine \u2014 Source Available", tone: "source" },
    tagline: "A deterministic-first hybrid language engine with a Transformer built from scratch.",
    summary:
      "A hybrid engine that answers from verified knowledge, sandboxed tools and code templates first, and falls back to a 6.05M-parameter decoder-only Transformer trained from scratch in PyTorch.",
    problem:
      "Small, inspectable AI should give correct answers for known questions every time, run in modest memory, and work without paid API keys.",
    links: {
      live: null,
      repo: "https://github.com/zelivon-labs/Tiny-Brain",
      apk: null,
    },
    repo: "zelivon-labs/Tiny-Brain",
    metrics: [
      { value: "6,053,760", label: "Transformer parameters (~6.05M)" },
      { value: "21,429", label: "Verified Q&A pairs" },
      { value: "~352.7 MB", label: "Steady RAM footprint" },
      { value: "84", label: "Algorithmic templates across 10 languages" },
    ],
    stack: ["PyTorch", "FastAPI (ASGI)", "TF-IDF inverted index", "Python AST sandbox", "Cloudflare Workers"],
    specs: [
      { label: "Model", value: "Decoder-only Transformer built from scratch in PyTorch" },
      { label: "Parameters", value: "6,053,760 (~6.05M)" },
      { label: "Validation loss", value: "1.8195" },
      { label: "Context / vocab", value: "128-character context, 100-token ASCII vocabulary" },
      { label: "Knowledge base", value: "21,429 verified Q&A pairs, 121 modular files, 8 domains" },
      { label: "Retrieval", value: "Inverted-index TF-IDF plus fuzzy matching" },
      { label: "Tools", value: "AST-sandboxed math and unit solver" },
      { label: "Code", value: "84 algorithmic templates across 10 languages, 48 theory explainers" },
      { label: "Server", value: "FastAPI ASGI: /ping, /health, /generate, /stream" },
      { label: "Web search", value: "Zero-API-key 12-domain Edge RAG Cloudflare Worker" },
      { label: "Memory", value: "~352.7 MB steady RAM" },
      { label: "Deployment", value: "No public live deployment; source available on GitHub" },
    ],
    pipeline: [
      {
        kind: "client",
        title: "FastAPI Server",
        detail:
          "ASGI endpoints /ping, /health, /generate and /stream accept queries and stream responses.",
      },
      {
        kind: "safety",
        title: "Deterministic Tools",
        detail:
          "AST-sandboxed math and unit solver, 84 algorithmic templates across 10 languages and 48 theory explainers answer before any model runs.",
      },
      {
        kind: "data",
        title: "Verified Retrieval",
        detail:
          "Inverted-index TF-IDF and fuzzy matching over 21,429 verified Q&A pairs in 121 modular files across 8 domains.",
      },
      {
        kind: "edge",
        title: "Edge RAG Worker",
        detail:
          "A zero-API-key Cloudflare Worker performs live web search across 12 domains for retrieval-augmented answers.",
      },
      {
        kind: "ai",
        title: "Neural Fallback",
        detail:
          "6,053,760-parameter decoder-only Transformer (val_loss 1.8195, 128-char context, 100-token ASCII vocab), built from scratch in PyTorch.",
      },
      {
        kind: "output",
        title: "Low-Memory Runtime",
        detail: "The full engine holds a steady RAM footprint of about 352.7 MB.",
      },
    ],
    security: [
      "Math and unit expressions are evaluated in an AST sandbox.",
      "Core operation needs zero external paid API keys.",
      "The Edge RAG worker searches a fixed set of 12 domains.",
    ],
    disclaimer: null,
    dashboards: { cloudflare: true, supabase: false },
  },
];

export const getProject = (id) => projects.find((p) => p.id === id);

// Endpoints probed by /api/health. Only projects with a real live URL are included.
export const healthTargets = () =>
  projects
    .filter((p) => typeof p.links.live === "string" && p.links.live.startsWith("https://"))
    .map((p) => ({ id: p.id, name: p.name, url: p.links.live }));
