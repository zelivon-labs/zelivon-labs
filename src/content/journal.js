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
      "A compact language model should not be forced to guess arithmetic or memorize thousands of unstable facts. Here is how Tiny Brain routes exact queries through verified retrieval and a sandboxed math solver first, keeping its custom 6.05M-parameter engine lean within ~352.7 MB of RAM.",
    body: `
Tiny Brain is a lightweight, zero-cost AI assistant engineered by Zelivon Labs for students, developers, and everyday users who need fast answers on ordinary devices without paid subscriptions.

Most assistants route every request through massive cloud models, whether the user asks for ` + "`245 * 18`" + ` or a conceptual explanation. Tiny Brain is designed around a cleaner principle: **let exact deterministic tools handle factual and mathematical work first, and keep the neural model compact.**

## Why a compact neural model needs deterministic tools

A lightweight neural model trained from scratch does not have enough capacity to memorize huge encyclopedias or perform multi-step calculus accurately on its own. Forcing a small model to guess facts or numbers leads to confident mistakes.

By resolving exact queries through verified datasets and deterministic solvers before falling back to neural generation, Tiny Brain delivers trustworthy answers while staying small enough to run comfortably on modest infrastructure.

## Inside the custom 6.05M-parameter model

Tiny Brain includes an offline neural language model built and trained from scratch with strict resource targets:

- **6,053,760 parameters (~6.05M):** Parameters are the learned numerical weights inside a neural network—orders of magnitude smaller than multi-billion-parameter cloud models.
- **128-character context window:** Tuned for short, focused text inputs using a printable ASCII character vocabulary.
- **Validation loss of 1.8195:** Validation loss measures how accurately the model predicts unseen text during evaluation checks, reported directly as an honest technical benchmark.

Keeping the architecture lean allows the backend engine, model weights, and curated knowledge library to operate within approximately **352.7 MB** of steady RAM.

## Specialized layers checked before generation

Before the neural model generates text, Tiny Brain routes each prompt through four structured layers:

1. **Verified Q&A retrieval:** Searches **21,429 verified Q&A entries** across **121 topic collections** using a local **inverted index** (similar to the index at the back of a textbook, mapping words directly to matching entries) paired with typo repair.
2. **Sandboxed math solver:** Computes arithmetic, algebraic equations, unit conversions, derivatives, integrals, and limits deterministically without guessing digits.
3. **Coding and study library:** Delivers **84 structured coding guides across 10 languages**, **48 conceptual explainers**, and a **Simple Mode** option that explains ideas using clear, everyday examples.
4. **Zero-key live updates and deterministic fallback:** Routes time-sensitive requests across zero-key public feeds—news RSS, weather and air quality, live currency exchange rates, package releases, scientific papers, World Bank indicators, and safe public webpage reading. Smart edge tiering assigns fast live formatting and short lookups to lightweight inference while keeping complex reasoning, code generation, and requested Mermaid flowcharts on larger reasoning—backed by a **zero-LLM deterministic Markdown fallback** so structured live queries still return clean answers even if upstream models fail.

## Built for focused study and exports

The web interface pairs Topic Buckets with practical reading controls: **Stop Generating** (button or Esc), a **Scroll-to-Bottom** control for long answers, and dedicated **PDF / Study Print CSS** formatting alongside CSV, Excel, Markdown, and Word downloads.

## Clear capabilities and honest boundaries

Because its neural foundation uses ~6.05M parameters and a 128-character window, Tiny Brain is intentionally not built for long creative writing or open-ended multi-document drafting. Its strength lies in fast, reliable, zero-cost assistance for math, verified facts, study concepts, and everyday coding.

Live web app: [tiny-brain.working-ai.workers.dev](https://tiny-brain.working-ai.workers.dev)

Source: [github.com/zelivon-labs/Tiny-Brain](https://github.com/zelivon-labs/Tiny-Brain)
`,
  },
];

export const sortedPosts = () => [...posts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
export const getPost = (slug) => posts.find((p) => p.slug === slug);
