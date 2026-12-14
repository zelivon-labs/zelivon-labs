// Engineering Journal / Lab Notes.
// Add a post by adding an object to `posts`. Newest dates sort first automatically.

export const posts = [
  {
    slug: "swasth-ai-safety-before-generation",
    title: "Swasth AI: Emergency Checks Run Before Any Model",
    date: "2026-12-13",
    category: "Architecture",
    project: "swasth-ai",
    summary:
      "How Swasth AI orders its triage flow so deterministic rules, not a language model, surface 108 or 112 emergency help immediately.",
    body: `
Swasth AI is a trilingual (English, Odia and Hindi) voice and multimodal early guidance progressive web app. Its most important design decision is about order: what runs first when a message arrives.

## The safety check comes first

Every input passes through a deterministic emergency rule check before any generative step runs. It is plain rule matching with no AI round trip, so it adds 0 ms of model latency. When an emergency or crisis pattern is detected, the app skips generative chat and surfaces **108, 112 and 14416 helpline guidance** directly.

The reasoning is simple. A generative system can be slow or uncertain. None of those failure modes belong on the emergency path, so the emergency path does not depend on one.

## Guardrails around guidance

Non-emergency questions continue through a guarded flow:

- Grounded search across a curated library of **607 verified public health topics**
- Explicit refusal for tablet dosages, drug prescriptions or formal diagnoses
- **Anti-steroid dermatology guardrails** warning against unprescribed steroid or antibiotic creams

All server-side configuration stays strictly off the client browser.

## Built for weak networks

Most of the bandwidth optimization happens directly on the user's device:

1. Photos are downscaled with canvas on the client, from up to **12 MB to under 350 KB**, before upload.
2. **10 first-aid guides** stay available offline inside the saved web app.
3. Registered users can generate a compact PDF triage slip **under 50 KB** on the device.

Voice input, hands-free call mode and full-response audio playback let citizens listen comfortably in English, Odia or Hindi.

## Testing

The repository includes **141 passing automated tests** covering safety triggers, language routing, offline guides, PDF generation and UI flows.

> Swasth AI provides informational early guidance only. It is not a medical diagnosis or a substitute for a qualified doctor. In an emergency, call 108 or 112.

Source: [github.com/zelivon-labs/SWASTH-AI-](https://github.com/zelivon-labs/SWASTH-AI-)
`,
  },
  {
    slug: "teamspace-zero-trust-collaboration",
    title: "TeamSpace: Enforcing Permissions Inside the Database",
    date: "2026-12-13",
    category: "Security",
    project: "teamspace",
    summary:
      "TeamSpace treats every client as untrusted. Permissions live inside database row-level security, files sit behind 300-second signed links, and workflows run on the server.",
    body: `
TeamSpace is a unified collaboration workspace: chat, announcements, a private drive, tasks and attendance, on web and Android. The guiding rule is that the client is never trusted to enforce permissions on its own.

## Permissions inside the database

The backend enforces **column-hardened Row Level Security**. Policies decide which rows and columns each member can reach. If an unauthorized request arrives, the database rejects it directly.

The same principle applies to team workflows:

- Tasks follow a **6-state lifecycle enforced on the server**, so states cannot be skipped.
- Formal announcements support **mandatory acknowledgement** with leader audit timestamps.
- **Attendance audits are restricted to team leaders.**

## Private files, short-lived links

Uploaded files go to a private storage bucket with no public URLs. Access is granted only to active team members through **signed URLs that expire after 300 seconds**, alongside safe in-app previews for images, video, audio, code and PDFs.

## Server-side isolation

Work-assistant features route through an authenticated server endpoint so zero private credentials are ever exposed in the client bundle.

Source: [github.com/zelivon-labs/Team-Space](https://github.com/zelivon-labs/Team-Space)
`,
  },
  {
    slug: "tiny-brain-deterministic-first",
    title: "Tiny Brain: Exact Tools First, Compact Neural Model Last",
    date: "2026-12-13",
    category: "Research",
    project: "tiny-brain",
    summary:
      "Tiny Brain pairs a custom 6.05M-parameter neural model trained from scratch with verified retrieval and sandboxed math tools, checking deterministic layers first.",
    body: `
Tiny Brain is a deterministic-first hybrid assistant built for everyday clarity at zero cost. It includes a compact custom neural model, but most of the system exists so exact questions never need to be guessed.

## The compact neural foundation

The offline neural model is a **custom 6.05M-parameter language model trained from scratch**:

- **6,053,760 parameters** (~6.05M)
- **128-character context** window and printable ASCII vocabulary
- Validation loss of **1.8195**

Keeping the model compact allows the entire backend engine, weights and knowledge library to stay within roughly **352.7 MB** of steady RAM.

## Deterministic layers

- **Curated knowledge base:** 21,429 verified Q&A entries across 121 topic collections, searched with local inverted-index matching and typo repair.
- **Exact math and symbols:** a sandboxed solver handles arithmetic, equations, units, derivatives, integrals and limits without guessing.
- **Coding & theory:** 84 structured coding guides across 10 languages, 48 explainers and one-tap Simple Mode analogies.
- **Live public updates:** real-time routing across open public news, weather, currency, software releases and research feeds, plus strict address checks on user-shared links.

Live web app: [tiny-brain.working-ai.workers.dev](https://tiny-brain.working-ai.workers.dev)

Source: [github.com/zelivon-labs/Tiny-Brain](https://github.com/zelivon-labs/Tiny-Brain)
`,
  },
];

export const sortedPosts = () => [...posts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
export const getPost = (slug) => posts.find((p) => p.slug === slug);
