// All portfolio content lives here — edit this file to update the site's text and links.

export const profile = {
  name: "Muhammad Qasim",
  role: "Flutter & Mobile Developer",
  location: "Lahore, Pakistan",
  timezone: "UTC+5",
  email: "qasimmushtaq223@gmail.com",
  /** Opens Gmail compose in the browser (not the OS mail app). */
  emailHref:
    "https://mail.google.com/mail/?view=cm&fs=1&to=qasimmushtaq223@gmail.com&su=" +
    encodeURIComponent("Role / project brief for Qasim"),
  phone: "+92 339 404 6948",
  phoneHref: "+923394046948",
  linkedin: "https://www.linkedin.com/in/muhammad-qasim--/",
  tagline:
    "Production Flutter & React Native apps — AI pipelines, offline-first sync, and store releases your users can rely on.",
  lede:
    "Flutter & React Native engineer with 3+ years delivering iOS and Android products from first commit to App Store and Google Play. Currently at Devno Sol building QC Advanced, a quality-control app for field inspections, alongside two live products: an AI memoir app spanning five providers, and a real-time community app for a sailing event series.",
  status: "Open to opportunities · Recruiters welcome",
};

export const stats = [
  { n: "3+", l: "years shipping production mobile apps" },
  { n: "10+", l: "apps live on App Store & Google Play" },
  { n: "40%", l: "faster task completion for field teams" },
  { n: "30%", l: "fewer crashes on live products" },
];

export const about = {
  paragraphs: [
    `The work that matters sits where the mobile UI meets long-running systems — AI jobs, offline sync, real-time feeds — and the experience still has to feel instant on a phone. At Devno Sol that means coordinating five AI providers inside one Flutter client: text, image, video, voice cloning, and live transcription, with a UI that stays responsive while each pipeline fails, retries, and resolves on its own timeline.`,
    `Apps are built with Clean Architecture and feature-based MVVM so large Flutter codebases stay changeable after launch. Offline-first data layers, careful background work, and cross-platform delivery in Flutter and React Native go through store release — not demos. Backend and DevOps partnerships on AWS and GCP keep the mobile app from becoming the fragile link in the pipeline.`,
  ],
  quote: {
    text: `When work outlives the screen that started it — uploads, scheduled jobs, webhooks — the UI is the wrong place to enforce a business rule. It is a rendering layer, not a source of truth.`,
    cite: "Build note on subscription-gating race conditions",
  },
};

export const experience = [
  {
    title: "Flutter Developer",
    org: "Devno Sol",
    location: "Lahore",
    dates: "Feb 2026 — Present",
    current: true,
    bullets: [
      "Building QC Advanced, a React Native quality-control app for iOS and Android: inspection templates, scored checklists, site reports, role-based access, realtime chat, and Stripe billing.",
      "Lead Flutter development for an AI memoir app on iOS and Android: voice-to-chapter creation, AI illustration, life-scene video, PDF export, family sharing, and Stripe subscriptions.",
      "Integrated five AI capabilities across three providers — xAI Grok (text & image), xAI Grok Video, Resemble.ai (voice cloning), and AWS Transcribe — with async job polling and subscription-tier gating.",
      "Lead React Native development for a real-time sailing-event community app: live chat, event feed, Mapbox maps, media upload, and Firebase push notifications on TanStack Query and Zustand.",
      "Collaborate with backend and DevOps across AWS (ECS Fargate, RDS, ElastiCache, S3, CloudFront) and GCP (k3s, ArgoCD), delivered with Docker and Terraform.",
    ],
  },
  {
    title: "Mobile Application Developer",
    org: "DevStive",
    location: "Lahore",
    dates: "Jun 2025 — Feb 2026",
    bullets: [
      "Led end-to-end delivery of Asaan Kharidari, an offline-first shopping-list app: Clean Architecture + MVVM with Riverpod and Freezed, SQLite outbox-queue sync, Socket.IO updates, and bilingual English/Urdu UI.",
      "Built SMH, a patient-engagement app for Saleem Memorial Hospital, integrating existing HMIS/ERP APIs for lab results, prescriptions, and appointment booking.",
    ],
  },
  {
    title: "Mobile Application Developer",
    org: "Digital Stationz",
    location: "client Easy Clean Up B.V., Netherlands · Lahore",
    dates: "Dec 2024 — Jun 2025",
    bullets: [
      "Shipped three production Flutter apps for a Netherlands cleaning-services company: workforce task management, container tracking, and a full workforce platform with GPS attendance.",
      "Multi-role workflows (manager / supervisor / worker) improved task completion by 40% and reached 95% attendance accuracy; migrating legacy Java modules to Flutter lifted engagement by 25%.",
    ],
  },
  {
    title: "Mobile Application Developer",
    org: "Royal Monarch Industries",
    location: "Lahore",
    dates: "Dec 2023 — Dec 2024",
    bullets: [
      "Owned Flutter feature development end-to-end: state management, reusable widget architecture, code review, and Google Play release preparation across multiple products.",
    ],
  },
  {
    title: "Mobile App Development Intern",
    org: "Royal Monarch Industries",
    location: "Lahore",
    dates: "Jun 2023 — Nov 2023",
    bullets: [
      "Built responsive UI components, Firebase integrations, and reusable widget libraries in Agile delivery cycles.",
    ],
  },
  {
    title: "Freelance Full Stack Developer",
    org: "Self-employed",
    location: "Lahore",
    dates: "Mar 2023 — Jul 2025",
    bullets: [
      "Delivered 10+ mobile and web projects, including EV-Go — Top 10 finalist among 200+ teams at the World Startup Championship 2025 — and published 5+ apps to Google Play.",
    ],
  },
];

export const projects = [
  {
    name: "QC Advanced",
    badge: "In development",
    badgeType: "muted",
    platform: "iOS · Android",
    description:
      "Quality-control app for field inspections: scored checklists, site locations, reports, role-based access, realtime chat, and Stripe subscriptions. Expo and TypeScript on iOS and Android.",
    tags: ["React Native", "Expo", "TypeScript", "Stripe"],
    org: "Devno Sol",
    icon: "/projects/qc-advanced-app.png",
    accent: "#1d4ed8",
    accentSoft: "#dbeafe",
    link: null,
    linkLabel: null,
  },
  {
    name: "Memoir",
    badge: "Live · App Store",
    badgeType: "live",
    platform: "iOS · Android",
    description:
      "AI memoir app that turns spoken memories into illustrated, narrated chapters — Flutter client for iOS and Android backed by 25+ Node.js microservices on AWS ECS Fargate.",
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
    platform: "iOS · Android",
    description:
      "Real-time social app for guests and staff at a sailing week series: live chat, event feed, Mapbox fleet maps, media upload, and push notifications on a Go / NATS JetStream backend.",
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
    platform: "Android",
    description:
      "Workforce management for a Netherlands cleaning company: GPS attendance, task assignment, and resource requests with real-time Firebase sync.",
    tags: ["Flutter", "Firebase", "Clean Architecture"],
    org: "Digital Stationz",
    icon: "/projects/easy-personeel-app.png",
    accent: "#1d4ed8",
    accentSoft: "#dbeafe",
    link: "https://play.google.com/store/apps/details?id=com.digitalstations.digitalstations&hl=en_US",
    linkLabel: "View on Google Play",
  },
  {
    name: "DCS — Digital Clean Solution",
    badge: "Live · Google Play",
    badgeType: "live",
    platform: "Android",
    description:
      "Part of a three-app Flutter suite for Easy Clean Up B.V., sharing Firebase real-time sync and an offline-first architecture with Easy Personeel.",
    tags: ["Flutter", "Firebase"],
    org: "Digital Stationz",
    icon: "/projects/dcs-app.png",
    iconFit: "contain",
    accent: "#15803d",
    accentSoft: "#dcfce7",
    link: "https://play.google.com/store/apps/details?id=com.digitalcleansolution.nl&hl=en",
    linkLabel: "View on Google Play",
  },
  {
    name: "SMH — Hospital Patient App",
    badge: "Live · Google Play",
    badgeType: "live",
    platform: "Android",
    description:
      "Patient engagement and appointments for Saleem Memorial Hospital, integrated with the hospital’s HMIS/ERP for lab, radiology, and prescriptions.",
    tags: ["Flutter", "Riverpod", "HMIS/ERP API"],
    org: "DevStive",
    icon: "/projects/hospital-app.png",
    accent: "#9f1239",
    accentSoft: "#ffe4e6",
    link: "https://play.google.com/store/apps/details?id=com.healthcloudpk.smh&hl=en",
    linkLabel: "View on Google Play",
  },
  {
    name: "Asaan Kharidari",
    badge: "In development",
    badgeType: "muted",
    platform: "iOS · Android",
    description:
      "Offline-first shopping-list app with collaborative sharing and role-based permissions — SQLite outbox sync against a Node.js / PostgreSQL backend.",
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
    platform: "iOS · Android",
    description:
      "E-bike and scooter rental with live tracking, QR unlock, and token payments — Top 10 among 200+ teams at the World Startup Championship 2025.",
    tags: ["Flutter", "Firebase", "Google Maps"],
    org: "Freelance / FYP",
    icon: "/projects/evgo-app.png",
    accent: "#c2410c",
    accentSoft: "#ffedd5",
    link: null,
  },
];

export const stack = [
  {
    key: "Mobile",
    blurb: "What ships to phones — Flutter, React Native, iOS, and Android.",
    featured: true,
    accent: "#e03a28",
    accentSoft: "#ffe8e4",
    items: ["Flutter", "Dart", "React Native", "iOS", "Android"],
  },
  {
    key: "Architecture",
    blurb: "Patterns that keep large apps changeable after launch.",
    accent: "#0f766e",
    accentSoft: "#d8f3ef",
    items: ["Clean Architecture", "MVVM", "Riverpod", "Provider", "Bloc", "Offline-first sync", "RBAC"],
  },
  {
    key: "AI / LLM",
    blurb: "Multi-provider pipelines without freezing the UI.",
    accent: "#c2410c",
    accentSoft: "#ffedd5",
    items: ["xAI Grok", "Resemble.ai", "AWS Transcribe", "Async job polling"],
  },
  {
    key: "Firebase",
    blurb: "Auth, data, and push for production mobile apps.",
    accent: "#b45309",
    accentSoft: "#fef3c7",
    items: ["Firestore", "Auth", "Cloud Functions", "FCM", "Analytics"],
  },
  {
    key: "Real-time",
    blurb: "Live feeds, chat, and sync that survive flaky networks.",
    accent: "#1d4ed8",
    accentSoft: "#dbeafe",
    items: ["REST · Dio", "Socket.IO", "WebSockets", "NATS JetStream"],
  },
  {
    key: "Cloud / DevOps",
    blurb: "The same pipelines backend teams already trust.",
    accent: "#0e7490",
    accentSoft: "#cffafe",
    items: ["AWS (ECS, RDS, S3)", "GCP (k3s, ArgoCD)", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Fastlane"],
  },
  {
    key: "Backend",
    blurb: "Enough server-side fluency to partner cleanly.",
    accent: "#334155",
    accentSoft: "#e2e8f0",
    items: ["Node.js", "Express", "Go", "PostgreSQL", "Redis", "MongoDB", "MySQL"],
  },
  {
    key: "Tools",
    blurb: "Design handoff, APIs, tests, and delivery cadence.",
    accent: "#0f766e",
    accentSoft: "#ccfbf1",
    items: ["Git", "Figma", "Postman", "flutter_test", "mocktail", "Agile / Scrum"],
  },
];

export const education = {
  degree: "B.S. in Computer Science (BSCS)",
  school: "Riphah International University, Lahore",
  detail: "CGPA 3.61/4.0 · Dean’s List & Chancellor’s List",
  dates: "Oct 2021 – Jun 2025",
  skills: ["Analytical Skills", "Full-Stack Development"],
};

export const certifications = [
  { title: "Cyber Threat Management", org: "Cisco Networking Academy", year: "2025" },
  { title: "Machine Learning Deep Fundamentals", org: "Coursera", year: "2025" },
  { title: "Flutter and Dart Complete Guide", org: "Udemy", year: "2024" },
  { title: "Flutter Essentials", org: "Google Cloud Skills Boost", year: "2024" },
  { title: "Building a Dynamic Web App using PHP & MySQL", org: "Coursera", year: "2024" },
  { title: "Artificial Intelligence", org: "Riphah International University", year: "2024" },
  { title: "Business Model Innovation", org: "HEC Paris", year: "2024" },
  { title: "Developing a Google SRE Culture", org: "Google", year: "2024" },
  { title: "Developing Innovative Ideas for New Companies", org: "University of Maryland", year: "2024" },
  { title: "OOP in Java", org: "University of Illinois", year: "2024" },
  { title: "Approximation Algorithms", org: "EIT Digital", year: "2024" },
  { title: "AWS Academy Cloud Foundations", org: "AWS Academy", year: "2023" },
  { title: "Building Web Applications in PHP", org: "University of Michigan", year: "2023" },
  { title: "Databases and SQL for Data Science with Python", org: "IBM", year: "2023" },
  { title: "C++ Basics: Selection and Iteration", org: "Coursera", year: "2022" },
];

export const leadership =
  "Softec Programming Competition · 3rd place at ZindigiFest and Riphah Business Idea Competitions (2024–2025).";

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];
