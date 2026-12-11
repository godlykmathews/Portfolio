export const projects = [
  {
    id: "delivery",
    name: "Digital Delivery",
    category: "Delivery operations",
    summary:
      "Pharmaceutical distributors use Digital Delivery at their offices in Kochi and Idukki, Kerala. Each day, 20+ drivers across four firms record proof of delivery for more than 100 deliveries.",
    stack: ["Flutter", "React", "FastAPI", "PostgreSQL"],
    contribution:
      "I co-developed the Flutter driver app, React admin dashboard, and FastAPI backend. Drivers can collect signatures offline, and the app syncs queued records when their connection returns.",
    links: [
      {
        label: "https://zedwell.in",
        url: "https://zedwell.in",
      },
      {
        label: "Admin dashboard",
        url: "https://github.com/godlykmathews/Driver-Admin-Portal",
      },
      {
        label: "Backend",
        url: "https://github.com/godlykmathews/Driver-Backend",
      },
    ],
  },
  {
    id: "karyadhyaksha",
    name: "Karyadhyaksha",
    category: "Document search",
    summary:
      "An office assistant that answers questions about Malayalam and English documents and cites the page each answer comes from.",
    stack: ["FastAPI", "React", "BGE-M3", "Chroma"],
    contribution:
      "I built the backend that extracts text from scans, indexes passages, and retrieves them for answers. I added routing tests and made the answer pipeline reuse passages it had already retrieved.",
    links: [
      {
        label: "Source code",
        url: "https://github.com/godlykmathews/karyadhyaksha-rag-assistant",
      },
    ],
  },
  {
    id: "run-all-apps",
    name: "Run All Apps",
    category: "Developer tools",
    summary:
      "A VS Code extension that puts a workspace’s npm scripts and custom commands in the editor’s status bar.",
    stack: ["TypeScript", "VS Code API"],
    contribution:
      "I built configurable command buttons that pick up changes to workspace settings immediately. Each command can run in its own working directory and reuse an existing terminal.",
    links: [
      {
        label: "Source code",
        url: "https://github.com/godlykmathews/Run-All-Apps",
      },
    ],
  },
  {
    id: "fieldmate",
    name: "Fieldmate",
    category: "Local AI",
    summary:
      "An offline voice assistant for asking questions about documents and turning conversations into notes and tasks.",
    stack: ["Python", "FastAPI", "SQLite", "Ollama"],
    contribution:
      "I added checks that match citations to the original document text and used SQLite transactions to keep retried requests from creating duplicate notes or tasks.",
    links: [
      {
        label: "Source code",
        url: "https://github.com/godlykmathews/Fieldmate",
      },
    ],
  },
  {
    id: "parkavail",
    name: "ParkAvail",
    category: "Web applications",
    summary:
      "A parking directory that lets owners manage their listings and lets drivers look up parking by district.",
    stack: ["Node.js", "Express", "MongoDB"],
    contribution:
      "I worked on the owner portal and the Express API for looking up parking records by district or by an individual listing’s ID.",
    links: [
      {
        label: "Owner portal",
        url: "https://github.com/godlykmathews/Park-Avail-Admin",
      },
      {
        label: "Backend",
        url: "https://github.com/godlykmathews/ParkAvailBackend",
      },
    ],
  },
  {
    id: "agriculture",
    name: "Plant Monitoring",
    category: "Field monitoring",
    summary:
      "A dashboard that shows farmers which diseases the field system detected and whether the affected plants have been sprayed.",
    stack: ["Python", "React", "Raspberry Pi", "ESP32"],
    contribution:
      "I built the software backend and React dashboard for a team working on field sensors and spray controls. The dashboard shows disease events and spray status together and lets farmers request guidance for a specific event.",
    links: [
      {
        label: "Source code",
        url: "https://github.com/godlykmathews/plant-monitoring-system",
      },
    ],
  },
  {
    id: "khojbeen",
    name: "Khojbeen Mandali",
    category: "Publishing tools",
    summary:
      "A Ghost theme that helps the NGO Khojbeen Mandali publish fieldwork, resources, and stories.",
    stack: ["Ghost", "Handlebars", "CSS"],
    contribution:
      "I built reusable page templates and exposed theme settings in Ghost Admin so the editorial team can update the site without editing code.",
    links: [
      {
        label: "Source code",
        url: "https://github.com/godlykmathews/khojbeen-mandali-theme",
      },
    ],
  },
  {
    id: "prabhatha-vachanam",
    name: "Prabhatha Vachanam",
    category: "Mobile applications",
    summary:
      "A mobile app for reading a daily Bible verse, saving favourites, and sharing a verse as an image.",
    stack: ["Flutter", "Dart"],
    contribution:
      "I added on-device storage for favourite verses and an image export that captures the verse and its background together.",
    links: [
      {
        label: "Source code",
        url: "https://github.com/godlykmathews/prabhatha-vachanam",
      },
    ],
  },
];
