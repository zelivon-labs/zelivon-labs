// Product divisions. Add a new object to `projects` and it renders automatically in the
// divisions grid, the header Projects slider, /projects/:id, the hero status pill, /api/health and /control.
// Pure data only (no JSX, no asset imports): this file is also imported by functions/api/health.js.
//
// Field reference
//   id            URL slug used by /projects/:id (lowercase, dashes)
//   subtitle      Optional editorial subtitle shown on the project page
//   status.tone   "live" | "source" | "beta" | "research"   (controls badge colour)
//   statusNote    Honest current development/release status shown on the project page
//   links.live    Production URL, or null if there is no public deployment. Null links are never rendered.
//   links.apk     Optional Android download URL, or null.
//   repo          "owner/name" on GitHub. Used for links and GitHub telemetry in /control.
//   icon          Lucide icon name registered in src/lib/icons.jsx
//   whyItMatters  Optional array of intro paragraphs explaining why the project exists
//   beforeProblems Optional array of { title, detail } describing the situation before this product
//   approach      Optional { intro, points: [{ title, detail }] } describing boundaries and build philosophy
//   capabilities  Optional array of { title, detail, items?: string[] } showing what it delivers today
//   materials     Optional array of { label, detail } summarizing materials and technologies used
//   impact        Optional { paragraphs: string[], statusSummary: string }
//   pipeline      Ordered stages for the architecture flow diagram. kind: client | safety | edge | data | ai | output
//   dashboards    Which owner dashboards apply in /control: { cloudflare: bool, supabase: bool }

export const projects = [
  {
    id: "swasth-ai",
    name: "Swasth AI",
    subtitle: "A Trilingual Public Health & Early Guidance Companion",
    division: "Public Health & Clinical Triage Division",
    icon: "HeartPulse",
    status: { label: "Live · Stable", tone: "live" },
    statusNote:
      "Completed, tested milestone by Zelivon Labs. Active development is officially paused while the live application remains published in its stable state.",
    tagline: "Trilingual voice and multimodal medical triage built for everyday devices and low-bandwidth India.",
    summary:
      "A trilingual (English, Odia and Hindi) public health and early guidance progressive web app designed from the realities of rural and semi-urban communities, starting with a focus on Odisha.",
    problem:
      "Health guidance in rural Odisha has to work in spoken local languages, on everyday phones and unreliable networks, and it must never let a generative model delay emergency instructions.",
    links: {
      live: "https://swasth-ai.pages.dev",
      repo: "https://github.com/zelivon-labs/SWASTH-AI-",
      apk: null,
    },
    repo: "zelivon-labs/SWASTH-AI-",
    metrics: [
      { value: "0 ms", label: "Deterministic emergency circuit breaker" },
      { value: "607", label: "Verified WHO & national health topics" },
      { value: "249", label: "Odisha govt facilities across 30 districts" },
      { value: "141", label: "Passing automated quality tests" },
    ],
    whyItMatters: [
      "Access to clear, trustworthy health guidance is one of the most basic needs in daily life, yet for millions of people in rural and semi-urban communities, getting simple answers at the right time remains surprisingly difficult.",
      "At Zelivon Labs, we wanted to explore a practical question: what happens when a small technology studio designs a health guidance platform starting not from high-end urban smartphones, but from the everyday realities of a village family or a community health worker?",
      "From that question, Swasth AI was born, starting with a focus on Odisha and supporting English, Odia and Hindi.",
    ],
    beforeProblems: [
      {
        title: "Language Barriers",
        detail:
          "Most medical websites, symptom checkers and hospital forms exist primarily in English. Anyone comfortable speaking or reading only Odia or Hindi often cannot follow basic advice on fever, hydration, seasonal infections or warning signs.",
      },
      {
        title: "Confusion Over Slips & Lab Reports",
        detail:
          "Families frequently return from clinics holding handwritten prescriptions or printed laboratory test sheets filled with medical abbreviations, leading to missed precautions or unnecessary worry.",
      },
      {
        title: "Unsafe Self-Medication",
        detail:
          "Without clear early guidance, people dealing with skin rashes, itching or minor wounds sometimes buy random creams on their own, especially strong steroid or antibiotic ointments that can worsen infections.",
      },
      {
        title: "Delays During Sudden Emergencies",
        detail:
          "During acute moments such as chest pain, breathing trouble, snakebites, poisoning or pregnancy complications, families can lose crucial minutes searching for helpline numbers, safe first aid or the nearest government hospital.",
      },
      {
        title: "Unreliable Internet & Typing Friction",
        detail:
          "Elderly users or citizens unfamiliar with small phone keyboards often struggle to type symptoms, especially where mobile data drops unexpectedly.",
      },
    ],
    approach: {
      intro:
        "Instead of building an open-ended chatbot that tries to act like a doctor, Zelivon Labs built Swasth AI around restraint, clarity and three firm boundaries.",
      points: [
        {
          title: "Speak Only From Verified Health References",
          detail:
            "A curated library of 607 verified public health topics drawn from established sources such as the World Health Organization (WHO) and Indian national health advisories is searched first, grounding plain-language answers strictly in matching topics.",
        },
        {
          title: "Know When to Stop Talking",
          detail:
            "Whenever symptoms suggest a medical emergency or emotional crisis, Swasth AI skips normal AI chat and immediately surfaces verified helpline instructions (108 ambulance, 112 emergency response and 14416 Tele-MANAS mental health support). Requests for tablet dosages, drug prescriptions or formal diagnoses are politely refused and redirected to a qualified doctor or ASHA/ANM worker.",
        },
        {
          title: "Keep Everything Lightweight for Real Devices",
          detail:
            "The interface opens directly in a standard mobile browser and can be saved to a phone's home screen without an app store. Photos are resized gently on the user's device before upload so slow rural connections are not overloaded.",
        },
      ],
    },
    capabilities: [
      {
        title: "Trilingual Text & Voice Guidance (English, Odia, Hindi)",
        detail:
          "Switch smoothly between English, Odia and Hindi. Includes microphone voice input, a continuous hands-free voice call mode and a Listen control that reads the full response aloud in the chosen language.",
      },
      {
        title: "Skin & External Care Scanner",
        detail:
          "Upload or capture photos of skin rashes, wounds, eye irritation, nail concerns or minor pediatric skin issues. Describes visible signs plainly, shares safe non-medicinal home care, highlights warning signs and actively warns against unprescribed steroid or antibiotic creams.",
      },
      {
        title: "Prescription & Lab Report Explainer",
        detail:
          "Photograph handwritten prescriptions or lab reports to get a plain-language breakdown of tests and sections in English, Odia or Hindi, with an explicit reminder never to alter prescribed medicines without a doctor.",
      },
      {
        title: "10 Built-In Offline Emergency Guides",
        detail:
          "Even when mobile data drops completely, the saved web app keeps 10 trilingual first-aid guides available locally on the device.",
        items: [
          "Snakebites, CPR, severe bleeding, choking and heatstroke",
          "Burns, poisoning, seizures, unconsciousness and maternal warning signs",
        ],
      },
      {
        title: "Odisha Government Hospital Directory & 1-Tap SOS",
        detail:
          "Searchable directory and map covering 249 government healthcare facilities (DHH, CHC and PHC) across all 30 districts of Odisha, alongside 1-tap 108 calling and prefilled WhatsApp/SMS SOS messages with name, age and live GPS coordinates when permitted.",
      },
      {
        title: "Guest Mode & Printable Doctor Triage Slip",
        detail:
          "First-time visitors can test Swasth AI right away in Guest Mode (up to 5 free daily questions) without signing up. Signed-in users can download a compact PDF Doctor Triage Slip with reference ID, date, primary concern and summary notes for PHC/CHC visits.",
      },
    ],
    materials: [
      {
        label: "Web Interface",
        detail:
          "Standard HTML, CSS and JavaScript installed as an offline-capable Progressive Web App (PWA) with local caching.",
      },
      {
        label: "Edge Hosting & Routing",
        detail:
          "Serverless cloud edge infrastructure keeping response times steady and protecting provider logic behind web APIs.",
      },
      {
        label: "Database & Health Library",
        detail:
          "Structured cloud database storing profiles, triage reference records, usage limits and vector embeddings for the 607 verified health topics.",
      },
      {
        label: "Language, Vision & Speech",
        detail:
          "Multimodal reasoning for text and image explanation paired with dedicated Indian-language speech recognition and voice synthesis for Odia, Hindi and English.",
      },
      {
        label: "Mapping & Quality Checks",
        detail:
          "Open district mapping for Odisha facilities and 141 automated software tests verifying safety rules, language routing, emergency triggers, PDF output and UI flows.",
      },
    ],
    impact: {
      paragraphs: [
        "Working on Swasth AI demonstrated at Zelivon Labs that meaningful public health technology does not depend on flashy complexity; it depends on clarity, safety and respect for the people using it.",
        "By combining spoken regional languages, readable prescription explanations, offline first-aid references and clear guardrails in one web app, Swasth AI shows how everyday smartphones can serve as practical early-guidance companions before a patient reaches a clinic.",
        "Swasth AI is an informational and early triage support tool, not a replacement for a qualified physician, clinical laboratory diagnosis or hospital emergency room.",
      ],
      statusSummary:
        "Completed, tested milestone by Zelivon Labs. Active development is officially paused, with the stable live application remaining available in the Zelivon Labs portfolio.",
    },
    stack: [
      "HTML / CSS / JS PWA",
      "Cloudflare Pages Functions",
      "Supabase pgvector",
      "Gemini 2.5 Flash Lite",
      "Groq Llama 3.3 70B (failover)",
      "Sarvam Bulbul V3",
      "MeitY Bhashini",
    ],
    specs: [
      { label: "Languages", value: "English, Odia and Hindi (voice and text)" },
      { label: "Guest access", value: "Up to 5 free daily questions without signing up" },
      { label: "Edge runtime", value: "Cloudflare Pages Functions" },
      { label: "Clinical retrieval", value: "Supabase pgvector, 607 WHO and national health topics" },
      { label: "Primary / failover", value: "Gemini 2.5 Flash Lite with Groq Llama 3.3 70B failover" },
      { label: "Speech", value: "Sarvam Bulbul V3 and MeitY Bhashini" },
      { label: "Helplines & SOS", value: "0 ms rule trigger surfacing 108, 112, 14416 (Tele-MANAS) and GPS SOS" },
      { label: "Hospital directory", value: "249 government healthcare facilities across 30 districts of Odisha" },
      { label: "Image pipeline", value: "Client-side canvas downscaling, 12 MB to under 350 KB" },
      { label: "Offline support", value: "10 built-in trilingual emergency first-aid guides" },
      { label: "Records", value: "Client-side ABDM FHIR-ready PDF Doctor Triage Slip, under 50 KB" },
      { label: "Design targets", value: "~INR 0.04 per consultation, under 3 s latency (design targets)" },
      { label: "Test suite", value: "141 passing automated Node tests" },
    ],
    pipeline: [
      {
        kind: "client",
        title: "Trilingual Input",
        detail:
          "Voice, text or image in English, Odia or Hindi. Images are downscaled on the device with canvas, from up to 12 MB to under 350 KB, before upload.",
      },
      {
        kind: "safety",
        title: "Emergency Circuit Breaker",
        detail:
          "Deterministic red-flag rules run before any model call, as a 0 ms circuit breaker. Emergency matches skip AI entirely and surface 108 / 112 / 14416 and GPS SOS.",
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
          "Supabase pgvector search over 607 verified WHO and national public health topics grounds answers strictly in reference material.",
      },
      {
        kind: "ai",
        title: "Guarded Generation",
        detail:
          "Gemini 2.5 Flash Lite with Groq Llama 3.3 70B failover, wrapped in anti-steroid dermatology and dosage-refusal guardrails.",
      },
      {
        kind: "output",
        title: "Speech & Triage Slip",
        detail:
          "Full-response audio readout via Sarvam Bulbul V3 and MeitY Bhashini, plus a client-side PDF Doctor Triage Slip under 50 KB.",
      },
    ],
    security: [
      "Emergency detection is deterministic and runs before any model call.",
      "Requests for drug dosages, prescriptions or formal diagnoses are politely refused.",
      "Anti-steroid dermatology guardrails warn against unprescribed steroid or antibiotic creams.",
      "Provider API keys live only in Cloudflare edge secrets, never in the client bundle.",
    ],
    disclaimer:
      "Swasth AI provides informational triage guidance only. It is not a medical diagnosis, prescription or substitute for a qualified clinician. In an emergency, call 108 or 112 immediately.",
    dashboards: { cloudflare: true, supabase: true },
  },
  {
    id: "teamspace",
    name: "TeamSpace",
    subtitle: "A Unified Workspace by Zelivon Labs",
    division: "Zero-Trust Collaboration & Operations Division",
    icon: "UsersRound",
    status: { label: "Live · Stable", tone: "live" },
    statusNote:
      "Complete working release created and maintained by Zelivon Labs; currently kept in a stable, paused state.",
    tagline: "Calm, single-purpose team chat, announcements, 6-state tasks, private files and attendance.",
    summary:
      "A unified workspace built to stop small engineering teams, student project groups and focused workgroups from losing updates across scattered chats, spreadsheets and file links.",
    problem:
      "Small teams do not fail from lack of effort; they lose momentum when conversations, announcements, task progress, shared files and attendance records live across five disconnected tools.",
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
    whyItMatters: [
      "Most teams do not struggle because people lack effort; they struggle because daily work gets scattered across too many disconnected places. Messages sit in one chat app, files get lost inside long threads, tasks live in separate spreadsheets, and important announcements go unread because nobody knows who actually saw them.",
      "At Zelivon Labs, we built TeamSpace to study and solve this everyday coordination problem for small engineering groups, student project teams and focused workgroups inside one calm, single-purpose workspace.",
    ],
    beforeProblems: [
      {
        title: "Fragmented Conversations",
        detail:
          "Casual messages, urgent updates and task decisions all shared the same chat window, making important instructions easy to miss within minutes.",
      },
      {
        title: "No Proof of Acknowledgment",
        detail:
          "When a team lead shared a critical notice or deadline change, there was no straightforward way to verify which members had read and understood it.",
      },
      {
        title: "Unclear Task Progress",
        detail:
          "Without a shared workflow, leaders had to repeatedly ask members whether a task was started, waiting for review or needing revisions.",
      },
      {
        title: "Scattered Files & Manual Records",
        detail:
          "Shared documents lived across external links with little structure, while attendance and contribution logs stayed in separate sheets or were never tracked.",
      },
    ],
    approach: {
      intro:
        "TeamSpace replaces five separate tools with one lightweight, maintainable workspace governed by clear roles and server-side boundaries.",
      points: [
        {
          title: "Permissions Enforced Inside the Database",
          detail:
            "Every team workspace is invite-only, and column-hardened PostgreSQL Row Level Security ensures the database itself verifies who can view or update records.",
        },
        {
          title: "Explicit Accountability Without Clutter",
          detail:
            "Formal announcements are separated from chat with mandatory sign-off tracking, and tasks follow six explicit stages rather than vague checkboxes.",
        },
        {
          title: "Restraint Over Corporate Bloat",
          detail:
            "Favors clear navigation, readable typography and fast web plus native Android delivery without forcing small groups to pay for or learn oversized enterprise suites.",
        },
      ],
    },
    capabilities: [
      {
        title: "Private, Invite-Only Workspaces with Real Identities",
        detail:
          "Closed spaces open only to approved members. Onboarding ensures every member sets a real display name so messages, task updates and alerts show clearly who is responsible.",
      },
      {
        title: "Team Chat & Announcements with Read Sign-Off",
        detail:
          "Everyday chat stays separate from formal notices marked Normal, Important or Mandatory Acknowledgement. Members confirm mandatory notices with one tap while leaders track timestamps and send quick reminders to pending members.",
      },
      {
        title: "Structured Six-Stage Task Workflow",
        detail:
          "Tasks move cleanly through Assigned, Accepted, In Progress, Review Pending and either Completed or Changes Requested, with attached notes, links and completion checklists.",
      },
      {
        title: "Private Shared Drive with In-App Previews",
        detail:
          "Shared project files live in private storage restricted to active team members. Images, videos, audio clips, text/code files and PDFs preview directly in the app before downloading via 300-second signed URLs.",
      },
      {
        title: "Attendance & Contribution Tracking",
        detail:
          "Team leaders record session attendance (Present, Partial, Absent or Excused) alongside short contribution notes, preserving an orderly participation log across a project.",
      },
      {
        title: "Personal Workspace Controls & Appearance",
        detail:
          "Private personal to-do lists with deadlines, a dashboard search bar, Light and Dark modes, multiple accent and background themes and per-category notification controls.",
      },
      {
        title: "Focused Work Assistant",
        detail:
          "Built-in assistant console for technical questions, planning notes and code reviews, with clean response copying and document export backed by an authenticated server proxy.",
      },
      {
        title: "Web & Native Android Companion Experience",
        detail:
          "Runs across desktop browsers, mobile browsers and a native Kotlin Android APK with Firebase Cloud Messaging (FCM) and W3C Web Push alerts.",
      },
    ],
    materials: [
      {
        label: "Web Interface & Styling",
        detail:
          "React 18.3 and Vite 6.4 with custom Light and Dark stylesheets adapted for desktop and phone screens.",
      },
      {
        label: "Application Hosting",
        detail:
          "Cloudflare Workers serving pages, edge APIs and authenticated AI proxy endpoints quickly over HTTPS.",
      },
      {
        label: "Accounts, Realtime & Storage",
        detail:
          "Supabase PostgreSQL 15 with Row Level Security for accounts, team permissions, real-time messaging and private file storage.",
      },
      {
        label: "Android App & Push Alerts",
        detail:
          "Native Kotlin Android companion app paired with Google FCM HTTP v1 and browser W3C Web Push (VAPID).",
      },
    ],
    impact: {
      paragraphs: [
        "TeamSpace demonstrates how a small, focused lab group can replace scattered chats, manual attendance sheets and ad-hoc file links with one organized workflow.",
        "Teams gain clearer accountability on announcements, a transparent path from task assignment to leader review and one dependable home for shared project files without paying for enterprise software.",
      ],
      statusSummary:
        "Complete working release created and maintained by Zelivon Labs, currently kept in a stable, paused state.",
    },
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
      { label: "Frontend", value: "React 18.3 + Vite 6.4 (Light & Dark workspace themes)" },
      { label: "Edge runtime", value: "Cloudflare Workers" },
      { label: "Database", value: "Supabase PostgreSQL 15 with column-hardened RLS" },
      { label: "File storage", value: "Private team-files bucket, 300 s signed URLs + in-app preview" },
      { label: "Web notifications", value: "W3C Web Push (VAPID)" },
      { label: "Android notifications", value: "Google FCM HTTP v1" },
      { label: "Android app", value: "Native Kotlin APK, v1.0.1-android" },
      { label: "Tasks", value: "6-state server-enforced lifecycle" },
      { label: "Announcements", value: "Normal, Important and Mandatory Acknowledgement sign-off" },
      { label: "Attendance", value: "Leader-exclusive audits with contribution notes" },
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
    subtitle: "Deterministic-First Hybrid Language Engine",
    division: "Core AI & Deterministic Inference Research Division",
    icon: "BrainCircuit",
    status: { label: "Edge & Local Engine \u2014 Source Available", tone: "source" },
    statusNote: "Source available on GitHub; narrative profile will be expanded in the next pass.",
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
