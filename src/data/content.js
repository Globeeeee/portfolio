// All portfolio content lives here — edit this file to update the site's text and links.

export const profile = {
  name: "Muhammad Qasim",
  role: "Senior Flutter & Mobile Developer",
  location: "Lahore, Pakistan",
  timezone: "UTC+5",
  email: "qasimmushtaq223@gmail.com",
  phone: "+92 339 404 6948",
  phoneHref: "+923394046948",
  linkedin: "https://www.linkedin.com/in/muhammad-qasim--/",
  tagline:
    "Senior Flutter & Mobile Developer — shipping production iOS, Android & macOS apps, with AI pipelines, offline-first sync, and real-time systems built in.",
  lede:
    "Three-plus years taking cross-platform apps from a blank Flutter project to App Store and Google Play, currently leading two live products at Devno Sol: an AI-powered memoir app coordinating five AI providers, and a real-time community app for a major sailing event series. Based in Lahore, Pakistan.",
  status: "Open to work · Recruiters only",
};

export const stats = [
  { n: "3+", l: "years shipping production apps" },
  { n: "10+", l: "apps live on App Store / Play" },
  { n: "40%", l: "task-completion lift, Easy Personeel" },
  { n: "30%", l: "crash-rate reduction at Devno Sol" },
];

export const about = {
  paragraphs: [
    `Six months ago I was coordinating five different AI providers inside a single Flutter codebase — a text model, an image pipeline, a video pipeline, a voice-cloning engine, and a real-time transcription service — and learning that the hard part was never "can Flutter call this API." It was keeping a mobile UI responsive while several long-running jobs ran in the background, each with its own failure modes. That problem is close to what I do for a living now.`,
    `I focus on Clean Architecture and feature-based MVVM that keeps large Flutter codebases maintainable as they grow; offline-first data layers that stay reliable when connectivity doesn't; integrating multiple AI providers into one mobile experience without the UI falling apart; and cross-platform delivery — in both Flutter and React Native — through to actual store releases, not demos. I work directly with backend and DevOps teams across AWS and GCP so the mobile app is never the weak link in the pipeline.`,
  ],
  quote: {
    text: `Any time work outlives the screen that started it — background uploads, scheduled jobs, webhooks — the UI is the wrong place to enforce a business rule. It's a rendering layer, not a source of truth.`,
    cite: "from a build note on subscription-gating race conditions",
  },
};

export const experience = [
  {
    title: "Senior Flutter Developer",
    org: "Devno Sol",
    location: "Lahore",
    dates: "Feb 2026 — Present",
    current: true,
    bullets: [
      "Lead Flutter development of an AI-powered memoir app (iOS/Android/macOS): voice-to-chapter creation, AI illustration, life-scene video, PDF export, family sharing, Stripe subscriptions.",
      "Integrated five AI capabilities across three providers — xAI Grok for text and image generation, xAI Grok Video for photo-to-video scenes, Resemble.ai for voice cloning and narration, AWS Transcribe for real-time speech-to-text — with async job polling and subscription-tier gating.",
      "Lead React Native development of a real-time social app for a sailing event series: live chat, event feed, Mapbox maps, media upload, and Firebase push notifications, on TanStack Query and Zustand.",
      "Work directly with backend and DevOps across AWS (ECS Fargate, RDS, ElastiCache, S3, CloudFront) and GCP (k3s, ArgoCD), both shipped via Docker and Terraform.",
    ],
  },
  {
    title: "Mobile Application Developer",
    org: "DevStive",
    location: "Lahore",
    dates: "Jun 2025 — Feb 2026",
    bullets: [
      "Led end-to-end build of Asaan Kharidari, an offline-first shopping-list app: Clean Architecture + MVVM with Riverpod and Freezed, SQLite outbox-queue sync, Socket.IO real-time updates, bilingual English/Urdu UI.",
      "Built SMH, a patient-engagement app for Saleem Memorial Hospital, integrating the hospital's existing HMIS/ERP APIs for lab results, prescriptions, and appointment booking.",
    ],
  },
  {
    title: "Mobile Application Developer",
    org: "Digital Stationz",
    location: "client Easy Clean Up B.V., Netherlands · Lahore",
    dates: "Dec 2024 — Jun 2025",
    bullets: [
      "Shipped three live Flutter apps for a Netherlands cleaning-services company: workforce task management, container tracking, and a full workforce platform with GPS-based attendance.",
      "Multi-role workflows (manager / supervisor / worker) lifted task completion 40% and reached 95% attendance accuracy; migrated legacy Java modules to Flutter, lifting user engagement 25%.",
    ],
  },
  {
    title: "Mobile Application Developer",
    org: "Royal Monarch Industries",
    location: "Lahore",
    dates: "Dec 2023 — Dec 2024",
    bullets: [
      "Owned Flutter feature development end-to-end: state management, modular reusable widget architecture, code review, and Google Play release prep across multiple projects.",
    ],
  },
  {
    title: "Mobile App Development Intern",
    org: "Royal Monarch Industries",
    location: "Lahore",
    dates: "Jun 2023 — Nov 2023",
    bullets: [
      "Six-month internship building responsive UI components, Firebase integrations, and reusable widget libraries in Agile delivery cycles.",
    ],
  },
  {
    title: "Freelance Full Stack Developer",
    org: "Self-employed",
    location: "Lahore",
    dates: "Mar 2023 — Jul 2025",
    bullets: [
      "Delivered 10+ mobile and web projects, including EV-Go, a Top 10 finalist among 200+ teams at the World Startup Championship 2025; published 5+ apps to Google Play.",
    ],
  },
];

export const projects = [
  {
    name: "Memoir",
    badge: "Live · App Store",
    badgeType: "live",
    description:
      "AI-powered memoir app that turns spoken memories into illustrated, narrated chapters — 25+ Node.js microservices on AWS ECS Fargate behind a Flutter client for iOS, Android and macOS.",
    tags: ["Flutter", "xAI Grok", "Resemble.ai", "AWS"],
    org: "Devno Sol",
    icon: "/projects/memoir-app.png",
    accent: "#1f6f78",
    accentSoft: "#d7ecee",
    link: null,
    linkLabel: null,
  },
  {
    name: "Fleet",
    badge: "Live · App Store",
    badgeType: "live",
    description:
      "Real-time social app for guests and event staff at a sailing week series: live chat, an event feed, Mapbox maps of the fleet, media upload, and push notifications on a Go/NATS JetStream backend.",
    tags: ["React Native", "Go", "GCP", "Mapbox"],
    org: "Devno Sol",
    icon: "/projects/fleet-app.png",
    accent: "#1e3a8a",
    accentSoft: "#dbe7ff",
    link: null,
    linkLabel: null,
  },
  {
    name: "Easy Personeel",
    badge: "Live · Google Play",
    badgeType: "live",
    description:
      "Workforce management app for a Netherlands cleaning-services company: GPS-based attendance, task assignment, and resource requests, synced in real time on Firebase.",
    tags: ["Flutter", "Firebase", "Clean Architecture"],
    org: "Digital Stationz",
    icon: "/projects/workforce-app.png",
    accent: "#1d4ed8",
    accentSoft: "#dbeafe",
    link: "https://play.google.com/store/apps/details?id=com.digitalstations.digitalstations&hl=en_US",
    linkLabel: "Google Play",
  },
  {
    name: "DCS — Digital Clean Solution",
    badge: "Live · Google Play",
    badgeType: "live",
    description:
      "Part of a three-app Flutter suite for Easy Clean Up B.V., sharing the same Firebase real-time sync and offline-first architecture as Easy Personeel.",
    tags: ["Flutter", "Firebase"],
    org: "Digital Stationz",
    icon: "/projects/dcs-icon.webp",
    accent: "#15803d",
    accentSoft: "#dcfce7",
    link: "https://play.google.com/store/apps/details?id=com.digitalcleansolution.nl&hl=en",
    linkLabel: "Google Play",
  },
  {
    name: "SMH — Hospital Patient App",
    badge: "Live · Google Play",
    badgeType: "live",
    description:
      "Patient engagement and appointment app for Saleem Memorial Hospital, integrated directly with the hospital's existing HMIS/ERP system for lab, radiology, and prescriptions.",
    tags: ["Flutter", "Riverpod", "HMIS/ERP API"],
    org: "DevStive",
    icon: "/projects/hospital-app.png",
    accent: "#9f1239",
    accentSoft: "#ffe4e6",
    link: "https://play.google.com/store/apps/details?id=com.healthcloudpk.smh&hl=en",
    linkLabel: "Google Play",
  },
  {
    name: "Asaan Kharidari",
    badge: "In development",
    badgeType: "muted",
    description:
      "Offline-first shopping-list app with real-time collaborative list sharing and role-based permissions — SQLite outbox-queue sync with a Node.js/PostgreSQL backend.",
    tags: ["Flutter", "SQLite", "Socket.IO"],
    org: "DevStive",
    icon: "/projects/asaan-app.png",
    accent: "#0f766e",
    accentSoft: "#ccfbf1",
    link: null,
  },
  {
    name: "EV-Go",
    badge: "Top 10 finalist",
    badgeType: "muted",
    description:
      "E-bike and scooter rental platform with real-time tracking, QR-based unlocking, and token-based payments — Top 10 among 200+ teams, World Startup Championship 2025.",
    tags: ["Flutter", "Firebase", "Google Maps"],
    org: "Freelance / FYP",
    icon: "/projects/evgo-app.png",
    accent: "#c2410c",
    accentSoft: "#ffedd5",
    link: null,
  },
];

export const stack = [
  { key: "mobile", items: ["Flutter", "Dart", "React Native", "iOS", "Android", "macOS"] },
  {
    key: "architecture",
    items: ["Clean Architecture", "MVVM", "Riverpod", "Provider", "Bloc", "Offline-first sync", "RBAC"],
  },
  { key: "ai / llm", items: ["xAI Grok", "Resemble.ai", "AWS Transcribe", "Async job polling"] },
  { key: "firebase", items: ["Firestore", "Auth", "Cloud Functions", "FCM", "Analytics"] },
  { key: "real-time", items: ["REST · Dio", "Socket.IO", "WebSockets", "NATS JetStream"] },
  {
    key: "cloud / devops",
    items: ["AWS (ECS, RDS, S3)", "GCP (k3s, ArgoCD)", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Fastlane"],
  },
  { key: "backend exposure", items: ["Node.js", "Express", "Go", "PostgreSQL", "Redis", "MongoDB", "MySQL"] },
  { key: "tools", items: ["Git", "Figma", "Postman", "flutter_test", "mocktail", "Agile / Scrum"] },
];

export const education = {
  degree: "B.S. Computer Science",
  school: "Riphah International University, Lahore",
  detail: "CGPA 3.61/4.0 · Dean's List & Chancellor's List Honors",
  dates: "Jun 2025",
};

export const certifications = [
  "Flutter and Dart Complete Guide — Udemy (2024)",
  "Flutter Essentials — Google Cloud Skills Boost (2024)",
  "AWS Academy Cloud Foundations (2023)",
  "Databases and SQL for Data Science — Coursera (2024)",
  "Machine Learning Deep Fundamentals — Coursera (2025)",
  "Cyber Threat Management — Cisco (2025)",
  "OOP in Java — University of Illinois (2024)",
];

export const leadership =
  "Softec Programming Competition, Riphah University · ZindigiFest and Riphah Business Idea Competitions, 3rd place (2024–2025).";

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];
