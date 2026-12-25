// Product divisions. Add a new object to `projects` and it renders automatically in the
// divisions grid, the header Projects slider, /projects/:id, the hero status pill and /api/health.
// Pure data only (no JSX, no asset imports): this file is also imported by functions/api/health.js.

export const projects = [
  {
    id: "swasth-ai",
    name: "Swasth AI",
    subtitle: "A Trilingual Public Health & Early Guidance Companion",
    division: "Public Health & Early Guidance Division",
    logo: "/projects/swasth-ai-logo.png",
    icon: "HeartPulse",
    status: { label: "Live · Stable", tone: "live" },
    statusNote:
      "Completed, tested milestone by Zelivon Labs. Active development is officially paused while the live application remains published in its stable state.",
    tagline: "Trilingual voice and multimodal public health guidance built for everyday devices and weak mobile networks.",
    summary:
      "A trilingual (English, Odia and Hindi) public health and early guidance progressive web app designed from the realities of rural and semi-urban communities, starting with a focus on Odisha.",
    problem:
      "Health guidance in rural Odisha has to work in spoken local languages, on everyday phones and unreliable networks, and it must never let a generative system delay emergency instructions.",
    links: {
      live: "https://swasth-ai.pages.dev",
      repo: "https://github.com/zelivon-labs/SWASTH-AI-",
      apk: null,
    },
    repo: "zelivon-labs/SWASTH-AI-",
    metrics: [
      { value: "0 ms", label: "Emergency rule check before AI runs" },
      { value: "607", label: "Verified public health reference topics" },
      { value: "254", label: "Govt healthcare entries across 30 Odisha districts & apex centers" },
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
            "A curated library of 607 verified public health topics drawn from established national and international health advisories is searched first, grounding clear, accessible answers strictly in matching topics.",
        },
        {
          title: "Know When to Stop Talking",
          detail:
            "Whenever symptoms suggest a medical emergency or emotional crisis, Swasth AI skips normal AI chat and immediately surfaces verified helpline instructions (108 ambulance, 112 emergency response and 14416 mental health helpline). Requests for tablet dosages, drug prescriptions or formal diagnoses are politely refused and redirected to a qualified doctor or health worker.",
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
          "Photograph handwritten prescriptions or lab reports to get a clear, structured breakdown of tests and sections in English, Odia or Hindi, with an explicit reminder never to alter prescribed medicines without a doctor.",
      },
      {
        title: "10 Built-In Offline Emergency Guides",
        detail:
          "Even when mobile data drops completely, the saved web app keeps 10 trilingual first-aid guides available locally on the device.",
        items: [
          "Snakebite, Diarrhea & ORS, Heatstroke, Pregnancy danger signs, and Chest pain",
          "Burns, Dog bite, Choking, Pediatric fever / febrile seizures, and Drowning",
        ],
      },
      {
        title: "Odisha Government Hospital Directory & 1-Tap SOS",
        detail:
          "Searchable directory and map covering 254 government healthcare entries across all 30 districts of Odisha and national apex references, alongside 1-tap 108 calling and prefilled SMS or messaging SOS alerts with name, age and live GPS coordinates when permitted.",
      },
      {
        title: "Guest Mode & Printable Doctor Triage Slip",
        detail:
          "First-time visitors can test Swasth AI right away in Guest Mode (up to 5 free daily questions) without signing up. Signed-in users can download a compact PDF Doctor Triage Slip with reference ID, date, primary concern and summary notes for clinic visits.",
      },
    ],
    materials: [
      {
        label: "Web Interface",
        detail:
          "Standard HTML, CSS and JavaScript installed as an offline-capable Progressive Web App (PWA) with local caching.",
      },
      {
        label: "Serverless Edge Routing",
        detail:
          "Serverless edge runtime keeping response times steady and isolating server-side logic behind web endpoints.",
      },
      {
        label: "Structured Health Database",
        detail:
          "Cloud relational and vector database storing profiles, triage reference records, usage limits and searchable embeddings for the 607 verified health topics.",
      },
      {
        label: "Multimodal & Indic Speech Stack",
        detail:
          "Multimodal reasoning for text and image explanation paired with Indian-language speech recognition and voice synthesis for Odia, Hindi and English.",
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
      "Serverless Edge Functions",
      "Vector Health Search",
      "Multimodal Vision & Triage",
      "Indic Voice & TTS",
      "Offline First-Aid Cache",
    ],
    specs: [
      { label: "Languages", value: "English, Odia and Hindi (voice and text)" },
      { label: "Guest access", value: "Up to 5 free daily questions without signing up" },
      { label: "Hosting model", value: "Serverless edge runtime with browser-isolated logic" },
      { label: "Health library", value: "607 verified public health topics indexed for semantic retrieval" },
      { label: "Speech support", value: "Voice input, hands-free call mode and full-response audio playback" },
      { label: "Helplines & SOS", value: "0 ms deterministic rule trigger surfacing 108, 112, 14416 and GPS SOS" },
      { label: "Hospital directory", value: "254 government healthcare entries across 30 Odisha districts and national apex references" },
      { label: "Image pipeline", value: "On-device HTML5 Canvas resize (max 850px external/skin, 1024px reports, 0.78 JPEG quality)" },
      { label: "Offline support", value: "10 built-in trilingual emergency first-aid guides" },
      { label: "Records", value: "Device-generated printable PDF Doctor Triage Slip, under 50 KB" },
      { label: "Test suite", value: "141 passing automated software tests" },
    ],
    pipeline: [
      {
        kind: "client",
        title: "Trilingual Input",
        detail:
          "Voice, text or image in English, Odia or Hindi. Images are resized on-device via HTML5 Canvas (max 850px for external/skin photos, 1024px for prescriptions/reports, at 0.78 JPEG quality) before upload.",
      },
      {
        kind: "safety",
        title: "Emergency Circuit Breaker",
        detail:
          "Deterministic red-flag rules run before any AI step, as a 0 ms circuit breaker. Emergency matches skip AI entirely and surface 108, 112, 14416 and GPS SOS.",
      },
      {
        kind: "edge",
        title: "Isolated Edge Gateway",
        detail:
          "Serverless edge endpoints hold all provider configuration strictly on the server so the browser never receives private credentials.",
      },
      {
        kind: "data",
        title: "Verified Topic Retrieval",
        detail:
          "Semantic vector search across 607 verified public health topics grounds guidance strictly in reference material.",
      },
      {
        kind: "ai",
        title: "Guarded Reasoning",
        detail:
          "Multimodal reasoning with automatic failover, wrapped in anti-steroid dermatology and dosage-refusal guardrails.",
      },
      {
        kind: "output",
        title: "Speech & Triage Slip",
        detail:
          "Full-response audio readout in English, Odia or Hindi, plus a device-generated PDF Doctor Triage Slip under 50 KB.",
      },
    ],
    security: [
      "Emergency detection is deterministic and runs before any model call.",
      "Requests for drug dosages, prescriptions or formal diagnoses are politely refused.",
      "Anti-steroid dermatology guardrails warn against unprescribed steroid or antibiotic creams.",
      "Server configuration and credentials remain strictly off the client bundle.",
    ],
    disclaimer:
      "Swasth AI provides informational triage guidance only. It is not a medical diagnosis, prescription or substitute for a qualified clinician. In an emergency, call 108 or 112 immediately.",
  },
  {
    id: "teamspace",
    name: "TeamSpace",
    subtitle: "A Unified Workspace by Zelivon Labs",
    division: "Collaboration & Operations Division",
    logo: "/projects/teamspace-logo.png",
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
      { value: "0", label: "Client-exposed credentials" },
      { value: "v1.0.2", label: "Native Android companion APK" },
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
            "Every team workspace is invite-only, and column-hardened row-level security ensures the database itself verifies who can view or update records.",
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
          "Runs across desktop browsers, mobile browsers and a native Android APK with real-time browser and mobile push notifications.",
      },
    ],
    materials: [
      {
        label: "Web Interface & Styling",
        detail:
          "Modern component-based web app with custom Light and Dark stylesheets adapted cleanly for desktop and phone screens.",
      },
      {
        label: "Edge Hosting & API Proxy",
        detail:
          "Serverless edge hosting serving pages, authenticated work-assistant endpoints and push notification dispatch over HTTPS.",
      },
      {
        label: "Accounts, Realtime & Storage",
        detail:
          "Relational cloud database with row-level security for accounts, team permissions, live messaging and private team storage.",
      },
      {
        label: "Android Companion & Alerts",
        detail:
          "Native Android application paired with mobile push delivery and standard browser push notifications.",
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
      "Single-Page Web App",
      "Serverless Edge API",
      "Row-Level Database Security",
      "Private Signed Storage",
      "Web & Mobile Push",
      "Native Android App",
    ],
    specs: [
      { label: "Web client", value: "Responsive SPA with Light & Dark workspace themes" },
      { label: "Hosting model", value: "Global serverless edge runtime" },
      { label: "Database", value: "Relational database with column-hardened row-level security" },
      { label: "File storage", value: "Private team bucket, 300 s signed URLs + in-app preview" },
      { label: "Notifications", value: "Browser push + native Android background push delivery" },
      { label: "Android app", value: "Native Android APK, v1.0.2-android" },
      { label: "Tasks", value: "6-state server-enforced lifecycle" },
      { label: "Announcements", value: "Normal, Important and Mandatory Acknowledgement sign-off" },
      { label: "Attendance", value: "Leader-exclusive audits with contribution notes" },
      { label: "Assistant", value: "Authenticated server-proxied work assistant, zero client credentials" },
    ],
    pipeline: [
      {
        kind: "client",
        title: "Web & Android Clients",
        detail:
          "Responsive browser web application paired with a native Android APK (v1.0.2-android).",
      },
      {
        kind: "edge",
        title: "Edge API Gateway",
        detail:
          "Authenticated server proxy handles assistant requests and push dispatch while keeping all credentials on the server.",
      },
      {
        kind: "safety",
        title: "Column-Hardened RLS",
        detail:
          "Database row-level security restricts access per row and per column, enforcing permissions inside the database itself.",
      },
      {
        kind: "data",
        title: "Private Storage",
        detail:
          "Files live in a private team bucket and are reachable only through signed URLs expiring after 300 s.",
      },
      {
        kind: "ai",
        kindLabel: "Workflow",
        title: "Workflow Engine",
        detail:
          "6-state server-enforced task lifecycle, mandatory-signoff announcements and leader-exclusive attendance audits.",
      },
      {
        kind: "output",
        title: "Push Delivery",
        detail:
          "Preference-filtered notifications delivered across desktop browsers and native Android devices.",
      },
    ],
    security: [
      "Column-hardened row-level security enforces access inside the database.",
      "Private storage uses 300 s signed URLs with zero public file links.",
      "Task state transitions are enforced on the server, not the client.",
      "Authenticated assistant requests expose zero credentials to the client.",
    ],
    disclaimer: null,
  },
  {
    id: "tiny-brain",
    name: "Tiny Brain",
    subtitle: "A Lightweight, Free AI Assistant Built for Everyday Clarity",
    division: "Core AI & Deterministic Inference Research Division",
    logo: "/projects/tiny-brain-logo.png",
    icon: "BrainCircuit",
    status: { label: "Live · Active", tone: "live" },
    statusNote:
      "Active project developed by Zelivon Labs, live at tiny-brain.working-ai.workers.dev with open source on GitHub.",
    tagline:
      "Fast, free AI workspace powered by a 6M+ parameter custom model, curated multi-domain knowledge, exact math solvers, real-time streaming, zero-key live search, file analysis, interactive quizzes, and sandboxed browser code runners.",
    summary:
      "A compact, real-time, and completely free AI learning workspace built at Zelivon Labs for India and global learners: 6M+ parameter custom neural foundation, curated multi-domain study knowledge, exact math and STEM solvers, zero-key live search, file inspection, interactive quizzes, and isolated browser code sandboxes at zero cost.",
    problem:
      "Students, engineers and everyday citizens need accurate study, coding, math and Indian civic answers without monthly paywalls, arithmetic guessing, outdated facts or messy walls of text.",
    links: {
      live: "https://tiny-brain.working-ai.workers.dev",
      repo: "https://github.com/zelivon-labs/Tiny-Brain",
      apk: null,
    },
    repo: "zelivon-labs/Tiny-Brain",
    metrics: [
      { value: "6M+", label: "Custom in-house parameters" },
      { value: "Free & Real-Time", label: "Zero-cost public access, SSE streaming & live search" },
      { value: "10+ Languages", label: "Structured coding guides & interactive JS/Python/HTML sandboxes" },
      { value: "118 Elements + STEM", label: "Zero-LLM periodic table, math, units & Indian civic engine" },
    ],
    whyItMatters: [
      "Modern artificial intelligence assistants have changed how people learn, write code and search for answers. Yet for millions of students, engineers and everyday citizens, especially across India, mainstream tools still bring real barriers: monthly subscriptions, foreign defaults, outdated facts and long walls of text.",
      "Tiny Brain was created at Zelivon Labs with a practical goal: deliver a fast, real-time, and free study and development workspace combining deterministic exactness, multi-domain curated knowledge, live public updates, interactive learning tools, and sandboxed code execution at zero cost to the user.",
    ],
    beforeProblems: [
      {
        title: "High Cost & Heavy Requirements",
        detail:
          "Most modern AI systems lock useful capability behind subscriptions or heavy cloud hardware. Students preparing for school boards, university degrees or competitive exams needed a tool that opens freely on an everyday phone or laptop.",
      },
      {
        title: "Generic Answers Outside Indian Context",
        detail:
          "Global assistants frequently default to foreign currencies, emergency numbers, units and laws, forcing Indian students and citizens to search manually for civic portals, helplines or local topics.",
      },
      {
        title: "Guessed Numbers & Outdated Facts",
        detail:
          "Pure language models often guess arithmetic steps and struggle when real-world facts change after training, producing outdated facts, broken links or confident calculation errors.",
      },
      {
        title: "Messy Outputs & Hard-to-Scan Screens",
        detail:
          "Long unformatted paragraphs make studying tiring. Learners needed clean headings, rendered math, practice quizzes, code previews and neat chat organization by topic.",
      },
    ],
    approach: {
      intro:
        "Instead of relying on one oversized system for everything, Tiny Brain routes every question to the right deterministic, live, or neural layer so answers stay accurate, fast, and interactive.",
      points: [
        {
          title: "Exact Computation & Curated Knowledge First",
          detail:
            "Arithmetic, percentages, equations, calculus, unit conversions, the 118 IUPAC Periodic Table elements, STEM formulas, Indian Constitutional Articles and official Government of India helplines run deterministically before any generative step, alongside our Curated Multi-Domain Knowledge Base.",
        },
        {
          title: "Zero-Key Live Public Updates & Smart Tiering",
          detail:
            "Time-sensitive queries route directly to zero-key public feeds (news RSS across categories, weather and AQI, live ECB currency exchange rates, PyPI/npm/GitHub releases, arXiv and PubMed research papers, World Bank statistics and SSRF-safe public webpage reading), paired with smart edge tiering and a zero-LLM deterministic live fallback.",
        },
        {
          title: "Interactive Study Workspace & Isolated Sandboxes",
          detail:
            "Features real-time SSE token streaming with instant Stop (Esc), Scroll-to-Bottom, Study Print CSS, KaTeX math rendering, clickable MCQ Practice Quiz cards, Mermaid flowcharts, client-side + Attach file analysis up to 100 KB, isolated JS/HTML/WebAssembly Python code runners, up to 8 local Topic Buckets (plus 5-chat guest mode), Ctrl+K search and 1-click JSON Backup & Restore.",
        },
      ],
    },
    capabilities: [
      {
        title: "6M+ Parameter Custom Neural Foundation",
        detail:
          "A lightweight custom language model trained in-house inside Zelivon Labs paired with fast real-time SSE token streaming, instant Stop Generating (Esc), Scroll-to-Bottom controls and dedicated Study Print / PDF CSS mode.",
      },
      {
        title: "Curated Multi-Domain Knowledge Base",
        detail:
          "Spans Class 10 to 12 boards, B.Tech engineering and computer science, MBBS and life sciences, commerce, arts, structured coding across 10+ languages and Indian civics, matched locally with typo-tolerant retrieval.",
      },
      {
        title: "Zero-LLM Instant Student & Utility Engine",
        detail:
          "Evaluates arithmetic, percentages, algebraic equations, calculus and unit conversions inside a sandboxed math solver, plus live IST clock, all 118 IUPAC Periodic Table elements, core STEM formulas and Indian Constitutional Articles & GoI helplines without calling a model.",
      },
      {
        title: "Client-Side File & Code Attachment Analyzer",
        detail:
          "Use + Attach or drag-and-drop to inspect Python, JavaScript, HTML, CSS, CSV, JSON, Markdown and log files up to 100 KB directly in the session without storing uploaded files on any server.",
      },
      {
        title: "Interactive Learning Tools & Browser Code Sandboxes",
        detail:
          "Renders KaTeX LaTeX math, clickable MCQ Practice Quiz cards with instant scoring and user-requested Mermaid flowcharts, plus isolated sandbox=\"allow-scripts\" previews for HTML/SVG and Run JS alongside lazy browser WebAssembly Run Python with zero backend load.",
      },
      {
        title: "Zero-Key Live Routing & Privacy-First Topic Buckets",
        detail:
          "Fetches live news RSS, weather/AQI, ECB currency exchange rates, package releases, arXiv/PubMed papers, World Bank stats and SSRF-safe webpage summaries with smart edge tiering and deterministic live fallback, organized across up to 8 local Topic Buckets (plus 5-chat guest mode), Ctrl+K search and 1-click JSON Backup & Restore.",
      },
    ],
    materials: [
      {
        label: "Neural & Knowledge Engine",
        detail:
          "6M+ custom in-house neural parameters paired with typo-tolerant retrieval over our Curated Multi-Domain Knowledge Base spanning Class 10–12, B.Tech, MBBS/Life Sciences, Commerce, Arts, Coding and Indian Civics.",
      },
      {
        label: "Zero-LLM Math & Study Engine",
        detail:
          "Sandboxed symbolic math and percentage evaluator, unit converter, live IST clock, 118 IUPAC Periodic Table elements, core STEM formulas and Indian Constitution & GoI helpline reference engine.",
      },
      {
        label: "Interactive Learning & Sandboxes",
        detail:
          "KaTeX LaTeX renderer, clickable MCQ Practice Quiz engine, Mermaid flowchart support, isolated sandbox=\"allow-scripts\" HTML/SVG and JavaScript runners, plus lazy browser WebAssembly Python execution.",
      },
      {
        label: "Open Edge Search & Streaming Layer",
        detail:
          "Real-time SSE token streaming, zero-key multi-domain public feed router, smart edge model tiering and zero-LLM deterministic live Markdown fallback with strict edge payload and rate guards.",
      },
      {
        label: "Local Workspace & Client Analyzer",
        detail:
          "Light and Dark modes, Study Print CSS, Stop (Esc), Scroll-to-Bottom, client-side + Attach file analyzer up to 100 KB, up to 8 local Topic Buckets, Ctrl+K chat search and 1-click JSON Backup & Restore.",
      },
    ],
    impact: {
      paragraphs: [
        "Tiny Brain demonstrates that Zelivon Labs can deliver a fast, real-time, and trustworthy everyday learning platform without charging fees or exposing users to bloated paywalls.",
        "Students get instant zero-LLM STEM utilities, 118 Periodic Table elements, KaTeX math, MCQ quizzes and downloadable study notes; developers get 10+ language guides, 100 KB local file analysis and sandboxed browser JS/Python runners; everyday users get Indian civic references, weather, currency rates and live news updates.",
      ],
      statusSummary:
        "Active project developed by Zelivon Labs, live at tiny-brain.working-ai.workers.dev with open source on GitHub.",
    },
    stack: [
      "6M+ Custom In-House Model",
      "Curated Multi-Domain Knowledge Base",
      "Sandboxed Symbolic Math",
      "10+ Language Coding Guides",
      "Browser Code Sandboxes",
      "Real-Time SSE & Zero-Key Search",
    ],
    specs: [
      { label: "Model", value: "6M+ parameter custom neural foundation trained in-house at Zelivon Labs" },
      { label: "Streaming & controls", value: "Real-time SSE token streaming, Stop Generating (Esc), Scroll-to-Bottom & Study Print CSS" },
      { label: "Knowledge base", value: "Curated Multi-Domain Knowledge Base (Class 10–12, B.Tech, MBBS/Life Sciences, Commerce, Arts, Coding, Indian Civics)" },
      { label: "Zero-LLM utility engine", value: "Safe math & percentages, units, IST clock, 118 IUPAC Periodic Table elements, STEM formulas & Indian Constitution/helplines" },
      { label: "Code & sandboxes", value: "10+ language guides, isolated HTML/SVG & JS sandbox frames + lazy WebAssembly Run Python (0 backend load)" },
      { label: "Interactive study tools", value: "KaTeX LaTeX math, clickable MCQ Practice Quiz cards with scoring & user-requested Mermaid flowcharts" },
      { label: "File analyzer", value: "+ Attach / drag-and-drop (Python, JS, HTML, CSS, CSV, JSON, MD, logs up to 100 KB, zero server file storage)" },
      { label: "Live public routing", value: "Zero-key feeds (news RSS, weather/AQI, ECB currency, PyPI/npm/GitHub, arXiv/PubMed, World Bank, safe URLs) + smart tiering & deterministic fallback" },
      { label: "Workspace & portability", value: "Up to 8 local Topic Buckets (5-chat guest mode), Ctrl+K cross-bucket search & 1-click JSON Backup/Restore" },
      { label: "Edge protection", value: "Origin & rate limits, 64 KB edge payload caps (413), 405 method guards, CSP & HSTS headers" },
      { label: "Live deployment", value: "tiny-brain.working-ai.workers.dev" },
    ],
    pipeline: [
      {
        kind: "client",
        title: "Streaming Workspace & Attach",
        detail:
          "Real-time SSE client with Stop (Esc), Scroll-to-Bottom, Study Print CSS, client-side + Attach file analysis (up to 100 KB), 8 local Topic Buckets, Ctrl+K search and JSON Backup/Restore.",
      },
      {
        kind: "safety",
        title: "Zero-LLM Utility & Math Engine",
        detail:
          "Deterministic math & percentage evaluator, unit converter, IST clock, 118 IUPAC Periodic Table elements, STEM formulas and Indian Constitutional Articles & GoI helplines run first.",
      },
      {
        kind: "data",
        title: "Curated Multi-Domain Retrieval",
        detail:
          "Typo-tolerant retrieval across our Curated Multi-Domain Knowledge Base covering Class 10–12, B.Tech, MBBS/Life Sciences, Commerce, Arts, Coding across 10+ languages and Indian Civics.",
      },
      {
        kind: "edge",
        title: "Zero-Key Live Edge Router",
        detail:
          "Fetches news RSS, weather/AQI, ECB currency rates, PyPI/npm/GitHub releases, arXiv/PubMed papers, World Bank stats and SSRF-safe webpage summaries—enforcing 64 KB payload caps (413), 405 method guards and zero-LLM fallback.",
      },
      {
        kind: "ai",
        title: "6M+ Model & Smart Tiering",
        detail:
          "6M+ custom in-house neural foundation paired with smart edge tiering across lightweight live formatting and deeper reasoning.",
      },
      {
        kind: "output",
        title: "Interactive Study & Sandboxes",
        detail:
          "Renders KaTeX math, clickable MCQ quizzes, Mermaid flowcharts and isolated sandbox=\"allow-scripts\" HTML/SVG, JS and WebAssembly Python runners plus CSV/Excel/Markdown/PDF/Word exports.",
      },
    ],
    security: [
      "HTML/SVG and JS previews run inside isolated sandbox=\"allow-scripts\" frames without allow-same-origin; Python runs client-side in WebAssembly with zero server load.",
      "Uploaded + Attach files (up to 100 KB) stay purely client-side and are never stored on any server.",
      "Edge gateway enforces strict origin/rate limits, 64 KB payload caps (HTTP 413), HTTP 405 method guards, CSP and HSTS headers.",
      "Shared URLs pass strict SSRF address validation, and Topic Buckets stay locally on the user's device with JSON Backup & Restore.",
    ],
    disclaimer: null,
  },
];

export const getProject = (id) => projects.find((p) => p.id === id);

// Endpoints probed by /api/health. Only projects with a real live URL are included.
export const healthTargets = () =>
  projects
    .filter((p) => typeof p.links.live === "string" && p.links.live.startsWith("https://"))
    .map((p) => ({ id: p.id, name: p.name, url: p.links.live }));
