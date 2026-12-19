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
      "In a public health guidance app, a language model should never delay emergency instructions. Here is how Swasth AI checks fixed safety rules in 0 ms first.",
    body: `
Swasth AI is a trilingual (English, Odia, and Hindi) public health and early guidance progressive web app built for everyday phones and slow mobile networks.

Its most important design rule is not about AI at all. It is about order: what happens first the moment a user sends a message.

## Why safety checks cannot wait for AI

When someone uses a health app during an urgent moment, waiting for a language model is the wrong trade-off. A generative model can take several seconds to respond over weak mobile data, and its output can vary depending on how a sentence is phrased.

During chest pain, heavy bleeding, poisoning, a snakebite, or an emotional crisis, a user does not need a paragraph of generated text. They need clear helpline numbers immediately.

## How the 0 ms rule check works

Every message in Swasth AI passes through a deterministic rule check before any AI step runs. Here, **deterministic** means fixed, predictable pattern matching: the same input always produces the same safety action with no AI round trip and 0 ms of model delay.

For example, if a message describes severe emergency warning signs or self-harm risk, Swasth AI skips generative chat completely and shows verified helpline instructions (**108** ambulance, **112** emergency response, and **14416** mental health support) right away.

## Keeping non-emergency guidance grounded

Questions that are not emergencies continue through a guarded flow designed to prevent unsafe advice:

- **Curated health references:** Swasth AI searches a library of **607 verified public health topics** first so replies stay anchored to established guidance instead of open-ended guessing.
- **No prescriptions or diagnoses:** Requests for tablet names, drug dosages, or medical diagnoses are refused politely and redirected to a qualified doctor or health worker.
- **Anti-steroid skin warnings:** When users ask about rashes or infections, the system warns against applying unprescribed steroid or antibiotic creams that can make skin infections worse.

All server configuration and API credentials stay strictly on the server and are never exposed in browser code.

## Saving mobile data on the user's phone

Most bandwidth optimization happens directly on the device before anything travels over the network:

1. Uploaded skin or prescription photos up to **12 MB** are resized on the phone using HTML canvas to **under 350 KB**.
2. **10 essential first-aid guides** are stored locally so users can open them even without an active internet connection.
3. Registered users can create a compact PDF triage summary **under 50 KB** right on their phone.

Voice input, hands-free voice mode, and audio playback let users listen comfortably in English, Odia, or Hindi without needing to read long walls of text on small screens.

## Testing the safety boundaries

The Swasth AI codebase includes **141 automated tests** that verify emergency triggers, language switching, offline first-aid guides, PDF creation, and screen flows before updates ship.

> Swasth AI offers general informational guidance only. It is not a medical diagnosis and cannot replace a qualified doctor. In an emergency, call 108 or 112 immediately.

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
      "Hiding a button in the browser does not protect team data. Here is how TeamSpace enforces permissions inside the database and protects files with short-lived links.",
    body: `
TeamSpace is a calm workspace for small student and engineering teams, bringing chat, announcements, private files, tasks, and attendance into one web and Android app.

From the start, we built TeamSpace around one security rule: **never trust the browser or mobile client alone to enforce permissions.**

## Why browser-only checks fail

In many simple apps, permissions are only checked in the user interface—for instance, hiding an admin tab when a regular member signs in. The problem is that anyone can inspect network requests or send requests directly to the backend, bypassing UI rules completely.

If the backend and database do not verify every action themselves, private messages or team files remain exposed.

## Checking permissions inside the database

TeamSpace enforces **column-hardened Row Level Security (RLS)** inside the database itself.

In plain terms, **Row Level Security** means the database checks who is making a request on every single row and column before returning or updating data. Even if someone crafts a custom request outside the app, the database blocks unauthorized reads and writes directly.

The same server-side discipline protects daily team workflows:

- **Task states cannot be skipped:** Tasks follow a **6-state lifecycle enforced on the server**, so statuses move in valid steps rather than arbitrary updates.
- **Tracked announcements:** Important notices support **mandatory acknowledgement** with leader audit timestamps showing who read them.
- **Restricted attendance logs:** Attendance audit controls are limited to verified team leaders at the database policy level.

## Protecting private files with 300-second links

Team files are uploaded to a private storage bucket that has no permanent public URLs. Guessing a filename or copying an old address will not open a file.

Whenever an active team member opens a document, photo, video, audio clip, code file, or PDF, the server checks membership and generates a temporary **signed URL**—a cryptographic link valid for only **300 seconds**. Once that timer expires, the link stops working automatically.

## Keeping credentials off the client

Assistant features and sensitive integrations route through authenticated server endpoints, ensuring zero private keys or internal credentials are bundled into the public web app.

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
      "A compact language model should not have to guess math or memorize thousands of facts. Here is how Tiny Brain checks exact tools first and runs cleanly within ~352.7 MB of RAM.",
    body: `
Tiny Brain is a free, lightweight assistant built for students, developers, and everyday users who need clear answers on ordinary devices without paid subscriptions.

Most modern AI assistants rely on massive cloud models for every question, whether the user asks for ` + "`245 * 18`" + ` or a complex essay. Tiny Brain takes the opposite approach: **use exact, reliable tools first, and keep the neural model small.**

## Why a small model needs backup tools

A compact language model trained from scratch does not have enough capacity to memorize huge encyclopedias or do exact multi-step calculus reliably on its own. Asking a tiny model to guess facts leads to confident mistakes.

By checking verified knowledge and deterministic solvers before falling back to generation, Tiny Brain stays honest on exact questions while keeping hardware usage tiny.

## Inside the compact neural model

Tiny Brain includes a custom offline language model trained from scratch with modest size targets:

- **6,053,760 parameters (~6.05M):** Parameters are the learned numeric weights inside a neural network—tiny compared to billion-parameter cloud models.
- **128-character context window:** Designed for short, focused text inputs using a clean printable ASCII character vocabulary.
- **Validation loss of 1.8195:** Validation loss measures how accurately the model predicts unseen text during training checks, giving an honest baseline rather than inflated claims.

Keeping the model lightweight allows the backend engine, weights, and local knowledge base to run within roughly **352.7 MB** of steady RAM.

## Checking exact layers before generating

When a query arrives, Tiny Brain routes it through specialized deterministic layers first:

1. **Verified Q&A retrieval:** Searches **21,429 verified Q&A entries** across **121 topic collections** using a local **inverted index** (much like the index at the back of a textbook, mapping words directly to matching entries) along with typo repair.
2. **Sandboxed math solver:** Evaluates arithmetic, algebraic equations, unit conversions, derivatives, integrals, and limits deterministically instead of guessing digits.
3. **Structured study & coding help:** Serves **84 coding guides across 10 languages**, **48 conceptual explainers**, and a **Simple Mode** option for plain analogies.
4. **Live public feeds:** Fetches current updates from open public news, weather, currency, software release, and research feeds, while checking user-shared URLs to block unsafe internal network addresses.

## Practical trade-offs

Because the neural layer uses only ~6.05M parameters and a 128-character window, Tiny Brain is not designed for open-ended creative writing or long multi-document essays. Its strength is fast, zero-cost help on factual questions, math, study concepts, and everyday coding.

Live web app: [tiny-brain.working-ai.workers.dev](https://tiny-brain.working-ai.workers.dev)

Source: [github.com/zelivon-labs/Tiny-Brain](https://github.com/zelivon-labs/Tiny-Brain)
`,
  },
];

export const sortedPosts = () => [...posts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
export const getPost = (slug) => posts.find((p) => p.slug === slug);
