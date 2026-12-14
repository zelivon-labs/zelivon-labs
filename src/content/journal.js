// Engineering Journal / Lab Notes.
// Add a post by adding an object to `posts`. Newest dates sort first automatically.
//
// Fields
//   slug      URL slug for /journal/:slug (lowercase, dashes, unique)
//   date      ISO date "YYYY-MM-DD"
//   category  Short label, e.g. "Build Log", "Architecture", "Research"
//   project   Optional project id from projects.js to link the post to a division
//   summary   One or two sentences for cards
//   body      Markdown subset: ## and ### headings, paragraphs, - and 1. lists,
//             > quotes, ``` code blocks, `inline code`, **bold**, [links](https://...)

export const posts = [
  {
    slug: "swasth-ai-safety-before-generation",
    title: "Swasth AI: Emergency Checks Run Before Any Model",
    date: "2026-12-13",
    category: "Architecture",
    project: "swasth-ai",
    summary:
      "How Swasth AI orders its triage pipeline so a deterministic circuit breaker, not a language model, decides when someone needs 108 or 112.",
    body: `
Swasth AI is a trilingual (Odia, Hindi, English) voice and multimodal triage PWA. Its most important design decision is about order: what runs first when a message arrives.

## The circuit breaker comes first

Every input passes through a deterministic emergency safety circuit breaker before any model is called. It is plain rule matching with no network round trip to an AI provider, so it adds 0 ms of model latency. When it detects an emergency, the app skips generation and surfaces **108/112 SOS with GPS dispatch** directly.

The reasoning is simple. A generative model can be slow, rate-limited or wrong. None of those failure modes are acceptable on the emergency path, so the emergency path does not depend on one.

## Guardrails around generation

Non-emergency questions continue to the AI layer:

- Retrieval from Supabase \`pgvector\` over **607 WHO/ICMR clinical embeddings**
- Generation with **Gemini 2.5 Flash Lite**, with **Groq Llama 3.3 70B** as failover
- **Anti-steroid dermatology guardrails** that constrain skin-related advice

All provider credentials stay in Cloudflare Pages Functions. The browser bundle contains no API keys.

## Built for weak networks

Most of the bandwidth work happens on the device:

1. Photos are downscaled with canvas on the client, from up to **12 MB to under 350 KB**, before upload.
2. **10 first-aid protocols** are available offline.
3. The consultation slip is an ABDM FHIR-ready PDF generated client-side, **under 50 KB**.

Speech runs on Sarvam Bulbul V3 and MeitY Bhashini, so the app works for people who prefer to speak rather than type.

## Targets and tests

The architecture is designed around two targets: roughly **INR 0.04 per consultation** and **under 3 seconds** of latency. These are design targets, not audited production figures. The repository currently has **141 passing automated Node tests**.

> Swasth AI provides informational triage guidance only. It is not a diagnosis or a substitute for a clinician. In an emergency, call 108 or 112.

Source: [github.com/zelivon-labs/SWASTH-AI-](https://github.com/zelivon-labs/SWASTH-AI-)
`,
  },
  {
    slug: "teamspace-zero-trust-collaboration",
    title: "TeamSpace: Letting the Database Say No",
    date: "2026-12-13",
    category: "Security",
    project: "teamspace",
    summary:
      "TeamSpace treats every client as untrusted. Permissions live in PostgreSQL RLS, files sit behind 300-second signed URLs, and AI calls go through an authenticated proxy.",
    body: `
TeamSpace is a collaboration workspace: chat, a private drive, tasks, announcements and attendance, on the web and on Android. The guiding rule is that the client is never trusted to enforce anything.

## Permissions in the database

The data layer is Supabase PostgreSQL 15 with **column-hardened Row Level Security**. Policies decide which rows and columns each user can reach. If a modified client sends a request it should not, the database rejects it.

The same principle applies to workflow rules:

- Tasks follow a **6-state lifecycle enforced on the server**, so a client cannot skip states.
- Announcements require **mandatory sign-off**.
- **Attendance audits are leader-exclusive.**

## Private files, short-lived links

Uploaded files go to a private \`team-files\` storage bucket. There are no public file URLs. Access is granted through **signed URLs that expire after 300 seconds**.

## No secrets on the client

AI features call an authenticated \`/api/ai\` LPU proxy running on Cloudflare Workers. The provider key stays in the Worker environment, and the proxy only answers signed-in users, so the client bundle exposes **zero secrets**.

## Notifications on both platforms

- Browsers receive **W3C Web Push** using VAPID.
- The native **Kotlin Android APK** (\`v1.0.1-android\`) receives **Google FCM HTTP v1** notifications.

The web client is React 18.3 with Vite 6.4. The Android APK is published on the repository's releases page.

Source: [github.com/zelivon-labs/Team-Space](https://github.com/zelivon-labs/Team-Space)
`,
  },
  {
    slug: "tiny-brain-deterministic-first",
    title: "Tiny Brain: The Transformer Is the Fallback",
    date: "2026-12-13",
    category: "Research",
    project: "tiny-brain",
    summary:
      "Tiny Brain pairs a 6.05M-parameter Transformer built from scratch with verified retrieval and sandboxed tools, and asks the deterministic parts first.",
    body: `
Tiny Brain is a deterministic-first hybrid language engine. It contains a small neural model, but most of the engine exists to avoid needing it.

## The neural model

The model is a **decoder-only Transformer built from scratch in PyTorch**:

- **6,053,760 parameters** (about 6.05M)
- **128-character context** window
- **100-token ASCII vocabulary**
- Validation loss of **1.8195**

A model this size cannot be relied on for facts, which is why it sits behind the deterministic layers.

## Deterministic layers

- **Verified knowledge:** 21,429 Q&A pairs across 121 modular files in 8 domains, searched with an inverted-index TF-IDF and fuzzy matching.
- **Math and units:** an AST-sandboxed solver evaluates expressions without executing arbitrary code.
- **Code:** 84 algorithmic templates across 10 languages, plus 48 theory explainers.
- **Live web search:** a zero-API-key Edge RAG Cloudflare Worker that searches 12 domains.

## Serving it

The engine runs as a FastAPI ASGI server with four endpoints:

\`\`\`
/ping
/health
/generate
/stream
\`\`\`

Its steady RAM footprint is about **352.7 MB**, and core operation needs no paid API keys. The live web deployment is accessible at [tiny-brain.working-ai.workers.dev](https://tiny-brain.working-ai.workers.dev).

Source: [github.com/zelivon-labs/Tiny-Brain](https://github.com/zelivon-labs/Tiny-Brain)
`,
  },
];

export const sortedPosts = () => [...posts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
export const getPost = (slug) => posts.find((p) => p.slug === slug);
