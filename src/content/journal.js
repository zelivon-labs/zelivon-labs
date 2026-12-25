// Engineering Journal / Lab Notes.
// Add a post by adding an object to `posts`. Newest dates sort first automatically.

export const posts = [
  {
    slug: "swasth-ai-safety-before-generation",
    title: "Why Swasth AI Runs Safety Rules Before Calling an AI Model",
    date: "2026-12-13",
    category: "Architecture",
    project: "swasth-ai",
    summary:
      "In a public health guidance application, an AI language model should never sit in front of urgent helpline instructions. Here is how Swasth AI checks deterministic safety rules in 0 ms first, keeps guidance grounded in 607 verified health topics, and minimizes mobile data usage on everyday phones.",
    body: `
Swasth AI is a trilingual (English, Odia, and Hindi) public health and early guidance progressive web app developed by Zelivon Labs for everyday smartphones and slow rural mobile networks.

Its core architectural rule is not about generative AI at all. It is about execution order: what runs first the moment a user enters a question or records voice input.

## Why safety checks cannot wait for AI

When someone opens a health guidance tool during a serious situation, waiting for a generative model creates unacceptable risk. Language models take seconds to respond over unstable mobile data, and their output can vary depending on phrasing.

In moments involving chest pain, breathing difficulty, heavy bleeding, poisoning, snakebites, or emotional crisis, users do not need a generated paragraph. They need verified emergency helpline numbers and clear next steps immediately.

## How the 0 ms rule check works

Every incoming query in Swasth AI passes through a deterministic rule layer before any generative step is called. Here, **deterministic** means rule-based pattern matching where identical inputs always trigger the exact same safety outcome without an AI round trip—adding **0 ms** of model latency.

For example, when symptoms indicate a sudden medical emergency or crisis risk, Swasth AI bypasses generative chat entirely and immediately surfaces official helpline guidance (**108** ambulance, **112** emergency response, and **14416** mental health support).

## Keeping non-emergency guidance grounded

Messages that pass the emergency check move into a strictly guarded guidance pipeline:

- **Curated health references:** Swasth AI searches a structured library of **607 verified public health topics** drawn from established advisories, anchoring answers directly to matching reference material instead of open-ended guessing.
- **No prescriptions or diagnoses:** Any request for tablet names, specific drug dosages, or formal diagnoses is respectfully declined and directed to a qualified doctor or community health worker.
- **Anti-steroid dermatology guardrails:** Inside the **Visual Skin & External Care Scanner**, the system warns explicitly against applying unprescribed steroid or antibiotic creams that can worsen skin infections, while text consultation enforces the 0 ms deterministic emergency bypass and dosage or diagnosis refusal.

All server configuration and sensitive credentials stay strictly on the server and are never bundled into the browser application.

## Optimizing bandwidth directly on the device

Rather than assuming fast broadband, Zelivon Labs designed Swasth AI to cut data consumption on the user's phone before requests leave the device:

1. Images are resized on-device via **HTML5 Canvas** (max **850px** for external and skin photos, **1024px** for prescriptions and lab reports, at **0.78 JPEG quality**) before upload.
2. **10 essential first-aid guides** (Snakebite, Diarrhea & ORS, Heatstroke, Pregnancy danger signs, Chest pain, Burns, Dog bite, Choking, Pediatric fever/febrile seizures, and Drowning) stay cached inside the saved web app so users can view them offline with zero connectivity.
3. Registered users can generate a compact PDF triage summary **under 50 KB** directly on their device.

Voice input, hands-free call mode, and full-response audio playback allow citizens to listen comfortably in English, Odia, or Hindi without typing on small phone keyboards.

## Automated quality verification

The repository includes **141 passing automated tests** verifying emergency triggers, language routing, offline guides, PDF generation, and interface workflows before updates ship.

> Swasth AI provides informational early guidance only. It is not a medical diagnosis and cannot replace a qualified doctor. In an emergency, call 108 or 112 immediately.

Live web app: [swasth-ai.pages.dev](https://swasth-ai.pages.dev)

Source: [github.com/zelivon-labs/SWASTH-AI-](https://github.com/zelivon-labs/SWASTH-AI-)
`,
  },
  {
    slug: "teamspace-zero-trust-collaboration",
    title: "How TeamSpace Controls Access to Private Data",
    date: "2026-12-13",
    category: "Security",
    project: "teamspace",
    summary:
      "Hiding a button in the browser interface does not protect private team files or messages. Here is how TeamSpace enforces permissions directly inside the database with Row Level Security, locks task workflows on the server, and protects shared files with 300-second expiring links.",
    body: `
TeamSpace is a unified collaboration workspace created by Zelivon Labs for student groups and engineering teams, bringing team chat, formal announcements, private file storage, tasks, and attendance into one web and Android application.

From the beginning, Zelivon Labs designed TeamSpace around a strict zero-trust principle: **never rely on the browser or mobile interface to enforce permissions.**

## Why interface-only security fails

In lightweight apps, access checks are frequently written only on the frontend—for example, hiding an admin button or dashboard tab for standard members. That approach breaks immediately because anyone can inspect network requests or send requests directly to the backend API.

Unless permissions are verified by the database and server on every call, private messages, member logs, and internal documents remain vulnerable.

## Enforcing permissions inside the database

TeamSpace protects tables using **column-hardened Row Level Security (RLS)** inside the database engine.

Specifically, **Row Level Security** ensures the database evaluates who is making a request on every single row and column before returning or modifying data. Even if an unauthorized request bypasses the user interface entirely, the database rejects it directly.

The same server-enforced structure governs everyday team operations:

- **Controlled task states:** Tasks follow a **6-state lifecycle enforced on the server**, preventing members from skipping required workflow stages.
- **Audited announcements:** Important notices support **mandatory read acknowledgement** with leader-visible audit timestamps.
- **Leader-restricted attendance:** Attendance audit controls are locked to verified team leaders at the policy layer.

## Protecting private files with 300-second signed links

Uploaded team files live inside a private storage bucket with no permanent public URLs. Knowing a filename or reusing an old link grants zero access.

When an active team member opens a document, image, video, audio file, code snippet, or PDF, the backend verifies membership and issues a temporary **signed URL**—a cryptographic access link that expires automatically after **300 seconds**. Once expired, the link stops working completely.

## Keeping credentials off the client

Workspace assistant features and sensitive backend integrations run through authenticated server endpoints so zero private keys or internal service credentials ever reach the public browser bundle.

Source: [github.com/zelivon-labs/Team-Space](https://github.com/zelivon-labs/Team-Space)
`,
  },
  {
    slug: "tiny-brain-deterministic-first",
    title: "How Tiny Brain Combines a Small AI Model with Useful Tools",
    date: "2026-12-13",
    category: "Research",
    project: "tiny-brain",
    summary:
      "A compact language model should not be forced to guess arithmetic or memorize unstable facts. Here is how Tiny Brain pairs a 6M+ parameter in-house engine with deterministic STEM utilities, curated multi-domain retrieval, real-time SSE streaming, local file inspection, interactive quizzes, and isolated browser code sandboxes.",
    body: `
Tiny Brain is a lightweight, zero-cost AI learning workspace engineered by Zelivon Labs for students, developers, and everyday users who need fast, structured answers on ordinary devices without paid subscriptions.

Most assistants route every request through massive cloud models, whether the user asks for ` + "`245 * 18`" + ` or a complex explanation. Tiny Brain follows a cleaner rule: **let exact deterministic solvers, zero-LLM student utilities, and curated retrieval handle factual and technical work first, supported by a compact 6M+ parameter in-house foundation.**

## Why a compact model works best alongside deterministic tools

Even a carefully built 6M+ parameter neural model trained in-house should not be asked to guess exact arithmetic, memorize ever-changing public numbers, or improvise safety-critical civic links. When an oversized or tiny model guesses facts, users get confident mistakes.

By checking deterministic evaluators and verified knowledge layers before calling generation, Tiny Brain keeps numbers, formulas, and public updates dependable while avoiding unnecessary cloud calls for routine lookups.

## Specialized layers checked before generation

Before the generative layer runs, Tiny Brain routes requests through structured deterministic and edge systems:

1. **Zero-LLM Instant Student & Utility Engine:** Evaluates arithmetic, percentages, algebraic equations, calculus, and unit conversions safely without calling a language model, and serves an instant IST clock, all **118 IUPAC Periodic Table elements**, core STEM formulas, Indian Constitutional Articles, and official Government of India helplines.
2. **Curated Multi-Domain Knowledge Base:** Retrieves answers locally across Class 10 to 12 subjects, B.Tech engineering and computer science, MBBS and life sciences, commerce, arts, structured coding guides across **10+ languages**, and Indian civics using typo-tolerant matching.
3. **Zero-key live updates and deterministic fallback:** Routes time-sensitive requests across zero-key public feeds—news RSS across categories, weather and air quality, live ECB currency exchange rates, PyPI, npm, and GitHub releases, arXiv and PubMed scientific papers, World Bank indicators, and SSRF-safe webpage summaries. Smart edge tiering pairs lightweight live formatting with deeper reasoning where needed, backed by a **zero-LLM deterministic Markdown fallback** so structured live queries still return clean tables even if upstream models fail.

## Streaming study tools, file inspection, and browser sandboxes

Tiny Brain turns answers into an interactive learning workspace directly inside the browser:

- **Real-time SSE token streaming:** Streams responses progressively with an instant **Stop Generating** button (or Esc), a **Scroll-to-Bottom** control, and **Study Print / PDF CSS** formatting alongside CSV, Excel, Markdown, and Word downloads.
- **Interactive learning aids:** Renders **KaTeX LaTeX** mathematical formulas cleanly, creates clickable **MCQ Practice Quiz** cards with instant scoring, and draws user-requested Mermaid flowcharts.
- **Client-side file analyzer (+ Attach):** Accepts drag-and-drop Python, JavaScript, HTML, CSS, CSV, JSON, Markdown, and log files up to **100 KB** right in the browser without storing uploaded files on any server.
- **Isolated browser code sandboxes:** Lets learners preview HTML/SVG and run JavaScript inside strict ` + "`sandbox=\"allow-scripts\"`" + ` frames (with ` + "`allow-same-origin`" + ` disabled), and run Python lazily via client-side WebAssembly with zero backend load.
- **Privacy-first local storage & edge guards:** Organizes up to **8 local Topic Buckets** (plus a 5-chat guest mode) with ` + "`Ctrl+K`" + ` search and 1-click JSON Backup & Restore on the user's device, protected at the edge by origin/rate limits, 64 KB payload caps (HTTP 413), HTTP 405 method guards, and strict CSP/HSTS headers.

## Honest scope by design

With its 6M+ parameter in-house core backed by smart edge tiering and deterministic tools, Tiny Brain is engineered specifically for reliable math, verified study topics, STEM formulas, live public updates, interactive quizzes, and safe code experimentation at zero cost.

Live web app: [tiny-brain.working-ai.workers.dev](https://tiny-brain.working-ai.workers.dev)

Source: [github.com/zelivon-labs/Tiny-Brain](https://github.com/zelivon-labs/Tiny-Brain)
`,
  },
];

export const sortedPosts = () => [...posts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
export const getPost = (slug) => posts.find((p) => p.slug === slug);
