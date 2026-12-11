export const projects = [
  {
    id: "delivery",
    name: "Digital Delivery",
    category: "Delivery operations",
    summary:
      "A proof-of-delivery app for four pharmaceutical distributors with offices in Kochi and Idukki, Kerala. Their 20+ drivers log over 100 deliveries a day.",
    stack: ["Flutter", "React", "FastAPI", "PostgreSQL"],
    contribution:
      "I co-developed the driver app, admin dashboard, and API. The app saves signatures offline and uploads them when the driver reconnects.",
    links: [
      {
        label: "https://zedwell.in",
        url: "https://zedwell.in",
      },
    ],
  },
  {
    id: "karyadhyaksha",
    name: "Karyadhyaksha",
    category: "Machine learning",
    summary:
      "A prototype that answers questions about Malayalam and English documents and shows the source pages.",
    stack: ["FastAPI", "React", "BGE-M3", "Chroma"],
    contribution:
      "I built the FastAPI service that reads scans with Tesseract and retrieves passages from Chroma for a local language model. I added routing tests and reused search results when generating answers.",
    links: [
      {
        label: "Source code",
        url: "https://github.com/godlykmathews/karyadhyaksha-rag-assistant",
      },
    ],
  },
  {
    id: "indian-flower-classifier",
    name: "Indian Flower Classifier",
    category: "Machine learning",
    summary:
      "A PyTorch image classifier that uses transfer learning with MobileNetV3-Small to recognize 28 categories of Indian flowers.",
    stack: ["PyTorch", "MobileNetV3-Small"],
    contribution:
      "I trained the model on the Indian Medicinal Flower Image Dataset (IMFI), which contains 6,316 flower images collected in Kerala and Karnataka, India.",
    links: [
      {
        label: "Source code",
        url: "https://github.com/godlykmathews/IndianFlowerClassifier",
      },
    ],
  },
  {
    id: "run-all-apps",
    name: "Run All Apps",
    category: "Developer tools",
    summary:
      "A VS Code extension for running npm scripts and custom commands from the status bar.",
    stack: ["TypeScript", "VS Code API"],
    contribution:
      "I added buttons that update when workspace settings change. Commands can use their own working directories and reuse an open terminal.",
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
    category: "Machine learning",
    summary:
      "An offline voice assistant for asking questions about documents and turning conversations into notes and tasks.",
    stack: ["Python", "FastAPI", "SQLite", "Ollama"],
    contribution:
      "I added citation checks against the source text and used SQLite transactions to prevent duplicate notes and tasks when a request is retried.",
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
      "A parking directory where drivers can find listings by district.",
    stack: ["Node.js", "Express", "MongoDB"],
    contribution:
      "I worked on the portal where owners manage listings and the Express routes for lookup by district or listing ID.",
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
      "A dashboard for checking plant disease detections and whether affected plants have been sprayed.",
    stack: ["Python", "React", "Raspberry Pi", "ESP32"],
    contribution:
      "My part of the team project was the backend and React dashboard. Farmers can review each detection and request guidance.",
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
      "I wrote the page templates and added settings that editors can change in Ghost Admin.",
    links: [
      {
        label: "khojbeenmandali.in",
        url: "https://khojbeenmandali.in",
      },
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
      "I added local storage for favourites and an export that saves the verse and its background as one image.",
    links: [
      {
        label: "Source code",
        url: "https://github.com/godlykmathews/prabhatha-vachanam",
      },
    ],
  },
];
