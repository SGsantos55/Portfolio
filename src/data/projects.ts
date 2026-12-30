export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectVideo = { id: string; url: string; title: string } & (
  { source: "youtube" } | { source: "local"; poster: string }
);

export type ProjectDetail = {
  overview: string | null;
  keyTech: string[];
  architecture: { flow: boolean; items: string[] };
  diagram: ProjectImage | null;
  decisions: string[];
  challenges: { problem: string; resolution: string }[];
  results: string[];
};

export type Project = {
  slug: string;
  name: string;
  subtitle: string | null;
  summary: string;
  problem: string | null;
  type: string | null;
  batch: string | null;
  status: "live" | "completed" | "in-progress" | "prototype" | null;
  year: string | null;
  tags: string[];
  implementation: string[];
  images: ProjectImage[];
  video: ProjectVideo | null;
  links: { github: string | null; demo: string | null };
  featured: boolean;
  published: boolean;
  detail: ProjectDetail | null;
};

export const projectsMeta = {
  comingSoon: true,
  comingSoonNote:
    "New projects and experiments are added here as they are finished.",
};

export const projects: Project[] = [
  {
    slug: "study-hub",
    name: "Study Hub",
    subtitle: "Offline-first Android study planner",
    summary:
      "Plan assignments, check your timetable and keep notes, photos and PDFs together by subject. Study Hub works offline without an account.",
    problem:
      "Checking what was due before class meant switching between a task list, a timetable screenshot and folders of course files. I wanted to find all three on my phone, even without a connection.",
    type: "Android app",
    batch: null,
    status: null,
    year: null,
    tags: ["Flutter", "Dart", "Riverpod", "Drift", "SQLite", "Android"],
    implementation: [
      "Group tasks into named lists, set deadlines and review open and completed work for any day.",
      "Save a timetable as a PDF or image and zoom in to read it offline.",
      "Organize links, PDFs, photos and autosaved notes by subject, with on-device dictation.",
    ],
    images: [],
    video: {
      source: "local",
      id: "study-hub",
      url: "/projects/study-hub/demo.mp4",
      poster: "/projects/study-hub/poster.webp",
      title: "Study Hub — 90-second Android walkthrough",
    },
    links: { github: "https://github.com/SGsantos55/Study-Hub", demo: null },
    featured: true,
    published: true,
    detail: {
      overview:
        "I built Study Hub around a typical class day. The walkthrough follows a database assignment from setting a deadline to finding the class on a saved timetable and writing notes alongside a diagram of relational keys.",
      keyTech: ["Flutter", "Dart", "Riverpod", "Drift", "SQLite", "Android"],
      architecture: {
        flow: false,
        items: [
          "Flutter screens use Riverpod to share state across task lists, daily reports and subject workspaces.",
          "Repositories use Drift to read and write local SQLite data. Core features need no backend or sign-in.",
          "Android handles deadline notifications, fingerprint prompts and access to the backup folder.",
        ],
      },
      diagram: null,
      decisions: [
        "Keep the phone as the primary copy of the data. This removes the need for a cloud account but means there is no automatic sync between devices.",
        "Use password-based encryption for private task lists and an optional fingerprint lock for individual subjects.",
      ],
      challenges: [
        {
          problem: "Private tasks could appear outside their original list.",
          resolution:
            "Hide locked tasks from daily reports and deadline alerts until the list is unlocked.",
        },
        {
          problem: "Uninstalling the app also removes its private storage.",
          resolution:
            "Let students choose a folder outside app storage for automatic encrypted backups of tasks, timetables, notes and attachments.",
        },
      ],
      results: [
        "Students can review work across lists, find their next class and open saved course material in airplane mode.",
        "Missed deadlines remain visible as pending alerts until marked as read.",
      ],
    },
  },
  {
    slug: "lora-forest-monitoring",
    name: "LoRa Network for Forest Monitoring",
    subtitle: null,
    summary:
      "A low-power network that alerts forest teams to illegal logging, gunshots, and fire risk in remote areas.",
    problem:
      "Forest teams cannot be everywhere at once, and remote sites have no reliable power or network coverage. Logging, gunshots, and early fire risk can go unnoticed until it is too late to respond.",
    type: "Group minor project",
    batch: "Batch 2080",
    status: "completed",
    year: null,
    tags: ["CNN", "Mel Spectrograms", "TinyML", "ESP32", "LoRa", "Python"],
    implementation: [
      "Classifies chainsaw, gunshot, axe, handsaw, and background sounds captured by an INMP441 MEMS microphone using an on-device TinyML model",
      "Combines DHT22 temperature/humidity and MQ-135 gas readings into a fire-risk score",
      "Relays readings and alerts over LDSE multi-hop LoRa through intermediate nodes to the gateway",
      "Publishes readings and alerts to a Firebase-backed dashboard with confidence bars and recent alerts",
      "Runs inference on the node and sleeps between events to keep power use low",
    ],
    images: [],
    video: {
      source: "youtube",
      id: "IdxKxiLiSck",
      url: "https://youtu.be/IdxKxiLiSck",
      title: "LoRa Network for Forest Monitoring — project video",
    },
    links: { github: null, demo: null },
    featured: true,
    published: true,
    detail: {
      overview:
        "Two ESP32-S3 sensor nodes and an ESP32-WROOM-32 gateway form a prototype that detects threat sounds and fire risk at the edge and delivers alerts to a live dashboard.",
      keyTech: [
        "TinyML / TensorFlow Lite Micro",
        "CNN on log-Mel spectrograms",
        "INMP441 MEMS microphone (I2S)",
        "ESP32-S3",
        "SX1278 LoRa + LDSE multi-hop",
        "Firebase Realtime Database",
      ],
      architecture: {
        flow: true,
        items: [
          "An INMP441 MEMS microphone on each node captures audio over I2S; a DHT22 and MQ-135 provide temperature, humidity, and gas readings. Acoustic threats come from the microphone, not the environmental sensors.",
          "The ESP32-S3 turns 2.5 s of audio into a 64 × 251 log-Mel spectrogram and runs a quantized INT8 CNN that classifies axe, chainsaw, gunshot, handsaw, and background sounds.",
          "Temperature, humidity, and gas readings are fused into a 0–5 fire-risk score. A threat class at 0.70 confidence or higher, or an elevated risk score, creates an alert.",
          "Alerts travel over SX1278 LoRa through LDSE synchronized relay hops to the gateway, which publishes readings and alerts to a Firebase-backed dashboard.",
        ],
      },
      diagram: null,
      decisions: [
        "Use a digital MEMS microphone over I2S so raw audio is available on-device; the DHT22 and MQ-135 are used only for fire-risk scoring.",
        "Drop the tree-falling class: its low-frequency crack overlapped background noise, leaving a five-class model.",
        "Use the Tiny CNN (2.5 s audio, 64 Mel bands, [8, 16, 64] filters, global average pooling) and INT8 quantization to fit the ESP32-S3's 512 KB SRAM.",
        "Use LDSE multi-hop instead of single-hop LoRaWAN to extend coverage without adding gateways.",
      ],
      challenges: [
        {
          problem:
            "The full and compact CNN designs exceeded the ESP32-S3 memory budget",
          resolution:
            "Reduced the audio window and Mel bands, replaced flatten+dense with global average pooling, and deployed the INT8 Tiny model.",
        },
        {
          problem:
            "Axe and gunshot sounds overlap with short background impulses",
          resolution:
            "Kept a background class and used a 0.70 threat-confidence threshold; tuning that threshold against field recordings remains follow-up work.",
        },
        {
          problem: "Fire-risk baselines and thresholds used placeholder values",
          resolution:
            "Bench-tested the prototype and documented site-specific calibration and a longer field deployment as future work.",
        },
      ],
      results: [
        "88.9% accuracy (200/225) and 0.984 micro-averaged AUC-ROC on the held-out FSC22 test split.",
        "ns-3 simulation: over 95% packet delivery at 3 km versus roughly 60% for single-hop LoRaWAN, with 42% lower network energy use.",
        "Three-board prototype validated alerts end to end, from on-device detection through LoRa to the dashboard.",
      ],
    },
  },
  {
    slug: "expense-tracker",
    name: "Expense Tracker",
    subtitle: "Personal Finance Platform",
    summary:
      "A full-stack personal finance app for individuals and freelancers, with budgeting, income tracking, Excel and PDF exports, and a grounded AI assistant that explains spending without inventing numbers.",
    problem:
      "Most expense apps log spending but do not show where the money actually goes. This one adds budgets, income, period comparisons, and an AI layer that can only narrate facts the backend has already computed.",
    type: "Full-stack project",
    batch: null,
    status: "live",
    year: null,
    tags: [
      "Flask",
      "PostgreSQL",
      "LangGraph",
      "Groq",
      "Pydantic",
      "OAuth",
      "Python",
      "Full Stack",
      "AI Integration",
      "Data Visualization",
      "Testing",
    ],
    implementation: [
      "Google OAuth sign-in with per-user data isolation",
      "Add, edit, and delete expenses with custom categories and descriptions",
      "Track recurring and monthly income and calculate savings",
      "Set overall and per-category monthly budgets",
      "Filter spending by week, month, last month, year-to-date, or a custom range",
      "View category breakdowns, trends, and month-over-month comparisons",
      "Export expenses as styled Excel workbooks (4 templates) or branded PDF statements",
      "Generate AI summaries and ask scoped questions about your finances",
    ],
    images: [],
    video: {
      source: "local",
      id: "expense-tracker",
      url: "/projects/expense-tracker/demo.mp4",
      poster: "/projects/expense-tracker/poster.webp",
      title: "Expense Tracker — product walkthrough",
    },
    links: {
      github: null,
      demo: "https://expense-tracker-sg-f501.vercel.app/",
    },
    featured: true,
    published: true,
    detail: {
      overview:
        "Expense Tracker is a full-stack personal finance application that helps individuals and freelancers understand where their money goes. Built with Flask and PostgreSQL, it goes beyond simple expense logging by combining budgeting, income tracking, financial comparisons, data export, and an AI assistant that explains spending without inventing numbers.",
      keyTech: [
        "Flask",
        "PostgreSQL (psycopg 3)",
        "Jinja2",
        "LangGraph",
        "LangChain",
        "Groq",
        "Pydantic",
        "openpyxl",
        "ReportLab",
        "Google OAuth",
        "Gunicorn",
        "pytest",
      ],
      architecture: {
        flow: false,
        items: [
          "Python owns the math, the LLM owns the words: all totals, budget allowances, comparisons, and savings are computed deterministically with Decimal, and the model can only narrate validated facts.",
          "LangGraph workflows handle summary generation and chat routing, including caching, retries, validation, and fallback paths.",
          "Numeric grounding with Pydantic schemas rejects AI output that references amounts or percentages that are not in the source facts.",
          "Deterministic fallbacks keep the product usable when AI is disabled, rate-limited, or unavailable.",
          "Scoped chat uses an intent allowlist, prompt-injection refusal, and read-only user-scoped tools.",
          "Cache invalidation uses a fingerprint over data, preferences, categories, budgets, and prompt and model versions.",
          "The code is modular: 34 Flask routes and 26 backend modules split across ai/, database/, templates/, and static/.",
        ],
      },
      diagram: null,
      decisions: [
        "Compute every financial figure in Python with Decimal so the AI never does arithmetic and cannot invent numbers.",
        "Validate AI output against the source facts and fall back to deterministic text instead of showing an ungrounded answer.",
        "Use parameterized SQL and user-scoped queries, with same-origin checks, and delete all associated data when an account is deleted.",
        "Use financial-month budgeting with day-overlap proration, and format currency, dates, and numbers by user preference.",
        "Keep the frontend in vanilla CSS and JS with Jinja2 templates, so the app stays light and fast without a frontend framework.",
        "Deploy with Render infrastructure-as-code, with Neon and Vercel configuration also in place.",
      ],
      challenges: [],
      results: [
        "Built a full-stack expense tracker with Flask, PostgreSQL, and Google OAuth, live on Vercel.",
        "Designed budgeting, income tracking, and period-based financial analytics.",
        "Added a grounded AI layer with LangGraph, Groq, Pydantic validation, caching, and safe fallbacks.",
        "Implemented Excel and PDF exports and a responsive fintech-style UI.",
        "About 340 automated test functions across 15 test files covering the core flows.",
      ],
    },
  },
  {
    slug: "crag-pdf-chat",
    name: "CRAG PDF Chat",
    subtitle: "Corrective Retrieval-Augmented Generation",
    summary:
      "A PDF question-answering app that grades what it retrieves and falls back to live web search when the document is not enough.",
    problem:
      "Standard RAG trusts whatever the retriever returns, so weak or irrelevant chunks lead to confident wrong answers. This app checks retrieval quality first and corrects course before answering.",
    type: "Personal project",
    batch: null,
    status: "live",
    year: null,
    tags: [
      "LangGraph",
      "LangChain",
      "RAG",
      "ChromaDB",
      "Groq",
      "Streamlit",
      "Python",
    ],
    implementation: [
      "Splits an uploaded PDF into chunks and embeds them with all-MiniLM-L6-v2 into a Chroma vector store",
      "Grades every retrieved chunk from 0.0 to 1.0 with an LLM and routes on a CORRECT, AMBIGUOUS, or INCORRECT verdict",
      "Rewrites the question and searches the web with Tavily when the document is not enough",
      'Keeps only relevant sentences before generating, and answers "I don\'t know" when nothing relevant remains',
    ],
    images: [],
    video: null,
    links: {
      github: "https://github.com/SGsantos55/crag-pdf-chat",
      demo: "https://crag-pdf-chat.streamlit.app/",
    },
    featured: true,
    published: true,
    detail: {
      overview:
        "CRAG PDF Chat is a LangGraph implementation of Corrective RAG with a Streamlit interface. Upload a PDF, ask a question, and inspect the verdict, the retrieved and web documents, the sentence-level keep or drop decisions, and the final answer.",
      keyTech: [
        "LangGraph StateGraph",
        "LangChain",
        "ChromaDB",
        "sentence-transformers/all-MiniLM-L6-v2",
        "Groq (ChatGroq)",
        "Tavily search",
        "Pydantic structured output",
        "Streamlit",
      ],
      architecture: {
        flow: true,
        items: [
          "Retrieve: the PDF is split into 500-character chunks with 100 overlap, embedded, and stored in Chroma. The top 4 chunks are retrieved for each question (chunk size, overlap, and top-k are adjustable in the app).",
          "Evaluate: an LLM scores each chunk from 0.0 to 1.0 with a short reason. The verdict is CORRECT if any chunk scores above 0.7, INCORRECT if every chunk scores below 0.3, and AMBIGUOUS otherwise.",
          "Route: CORRECT goes straight to refinement. INCORRECT rewrites the question into a short search query and uses only web results. AMBIGUOUS rewrites the query and combines the good internal chunks with web results.",
          "Refine: the context is split into individual sentences and an LLM keeps or drops each one, so only relevant sentences reach the prompt.",
          'Generate: the answer uses only the refined context, and returns "I don\'t know" if that context is empty.',
        ],
      },
      diagram: null,
      decisions: [
        "Grade each chunk separately and use two thresholds (0.7 and 0.3) so a partly useful retrieval is combined with web results instead of being thrown away or trusted blindly.",
        "Refine at sentence level so a long chunk with one useful line does not pull noise into the answer.",
        "Use Pydantic models with structured output for scores, keep or drop decisions, and rewritten queries, so routing never depends on parsing free text.",
        "Keep the pipeline in a plain Python backend with no UI code, and keep the Streamlit app as a thin layer that can be swapped out.",
        "Cache the embedding model, vector store, and graph with st.cache_resource so asking another question does not re-embed the PDF.",
      ],
      challenges: [
        {
          problem:
            "Normal RAG returns an answer even when the retrieved text is irrelevant",
          resolution:
            "Added a grading step and a verdict, so poor retrieval triggers a query rewrite and web search before any answer is generated.",
        },
        {
          problem:
            "Whole retrieved documents add noise to the prompt and invite hallucination",
          resolution:
            'Filtered the context sentence by sentence and told the model to answer only from what remains, with an explicit "I don\'t know" fallback.',
        },
        {
          problem:
            "Streamlit cannot hash the embeddings object, which broke caching of the vector store",
          resolution:
            "Passed the embeddings as _embeddings so Streamlit skips hashing that argument.",
        },
      ],
      results: [
        "Deployed and publicly usable on Streamlit Community Cloud.",
        "Every step is visible in the UI: verdict, retrieved, good, and web documents, sentence decisions, refined context, and the answer.",
      ],
    },
  },
  {
    slug: "portfolio-website",
    name: "Personal Portfolio Website",
    subtitle: "Spec-driven development with agentic coding",
    summary:
      "A live developer portfolio built from written specs, with an AI coding agent implementing each one using custom commands, skills and agents.",
    problem:
      "Prompting an AI agent without a plan drifts and is hard to verify. This site was built spec first, so every feature had a written goal and acceptance criteria before any code.",
    type: "Personal project",
    batch: null,
    status: "live",
    year: null,
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Spec-Driven Development",
      "Agentic Coding",
    ],
    implementation: [
      "Twelve written specs (00 to 11) define each feature with a goal, requirements and acceptance criteria",
      "An AI coding agent implements the specs using custom commands, skills and agents",
      "Type-check, lint and automated tests act as the quality gate before changes ship",
    ],
    images: [],
    video: null,
    links: {
      github: "https://github.com/SGsantos55/Portfolio",
      demo: "https://portfolio-website-beta-ten-10.vercel.app/",
    },
    featured: false,
    published: true,
    detail: {
      overview:
        "This portfolio was built with spec-driven development through agentic coding. Each part of the site started as a written spec, and an AI coding agent implemented it using custom commands, skills and agents.",
      keyTech: [
        "Next.js (App Router)",
        "TypeScript (strict)",
        "Tailwind CSS v4",
        "Resend (contact form)",
        "Vercel",
      ],
      architecture: {
        flow: true,
        items: [
          "Specify: each feature gets a spec with a goal, requirements and acceptance criteria.",
          "Implement: the coding agent builds against the spec using custom commands, skills and agents.",
          "Verify: type-check, lint and automated tests must pass before the change is committed.",
          "Revise: when a decision changes, the spec is updated so it stays the source of truth.",
        ],
      },
      diagram: null,
      decisions: [
        "Write the spec before the code, so the agent has a clear target and the result can be checked against it.",
        "Keep the specs in the repository and revise them when decisions change, so they do not go stale.",
        "Use custom commands, skills and agents for repeatable work instead of ad hoc prompts.",
      ],
      challenges: [],
      results: [
        "Deployed and publicly available on Vercel, with a working contact form that emails the owner.",
      ],
    },
  },
  {
    slug: "agentic-ai-workflows",
    name: "Agentic AI Workflows",
    subtitle: null,
    summary: "Agent-based AI workflows.",
    problem: null,
    type: null,
    batch: null,
    status: null,
    year: null,
    tags: [],
    implementation: [],
    images: [],
    video: null,
    links: { github: null, demo: null },
    featured: false,
    published: false,
    detail: null,
  },
  {
    slug: "llm-chatbots",
    name: "LLM Chatbots",
    subtitle: null,
    summary: "Chatbots built on large language models.",
    problem: null,
    type: null,
    batch: null,
    status: null,
    year: null,
    tags: [],
    implementation: [],
    images: [],
    video: null,
    links: { github: null, demo: null },
    featured: false,
    published: false,
    detail: null,
  },
];
