// Site content: profile, skills, experience, education. Case studies live in caseStudies.js.

export const site = {
  url: "https://qasimmushtaq.netlify.app",
  title: "Muhammad Qasim | Software Engineer building AI-powered products",
  description:
    "Software engineer in Lahore building AI-powered products. Production work with LLM, speech, voice and image generation services, Flutter and React Native apps, and backend APIs.",
};

export const profile = {
  name: "Muhammad Qasim",
  headline: "Software Engineer building AI-powered products.",
  intro:
    "I connect AI models to real products. That covers the model integration, the API behind it, and the iOS and Android app people actually use.",
  location: "Lahore, Pakistan",
  timezone: "UTC+5",
  availability: "Open to opportunities",
  email: "qasimmushtaq223@gmail.com",
  // Opens Gmail compose in the browser, not the OS mail app.
  emailHref:
    "https://mail.google.com/mail/?view=cm&fs=1&to=qasimmushtaq223@gmail.com&su=" +
    encodeURIComponent("Role for Muhammad Qasim"),
  linkedin: "https://www.linkedin.com/in/muhammad-qasim--/",
  github: "https://github.com/Globeeeee",
  whatsapp: "https://wa.me/923394046948",
  // Put the PDF in public/ and set its path, e.g. "/muhammad-qasim-cv.pdf". The CV buttons appear once this is set.
  cv: null,
};

export const navLinks = [
  { href: "/#ai", label: "AI" },
  { href: "/#work", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export const about = [
  "I am a software engineer with more than three years of experience shipping mobile products, and most of my recent work sits where those products meet AI. On LifeScribe, that means speech recognition, language models, image and video generation, and voice cloning working together inside one app that ordinary people pay for.",
  "Mobile is my strongest foundation. I have built production apps in both Flutter and React Native, which taught me to design for slow networks, long waits and strict store reviews. Those same constraints decide whether an AI feature feels reliable.",
  "I also work behind the app, on Node.js and Go services, PostgreSQL, and cloud deployment. I am now going deeper into Python and AI engineering, and I keep that learning separate from my production work.",
];

export const skills = [
  {
    name: "AI in products",
    summary: "AI services integrated into live products.",
    items: ["LLM and vision models", "Image and video generation", "Speech to text", "Voice cloning", "Retrieval and prompt design", "Output checks and model fallbacks"],
  },
  {
    name: "Software engineering",
    summary: "The services, data and web tools around the product.",
    items: ["TypeScript", "Node.js", "Go", "React", "PostgreSQL", "REST APIs", "WebSockets"],
  },
  {
    name: "Mobile engineering",
    summary: "My deepest experience, in two frameworks.",
    items: ["Flutter", "Dart", "React Native", "Expo", "Riverpod", "Offline sync", "In-app purchases", "App Store and Google Play releases"],
  },
  {
    name: "Cloud and infrastructure",
    summary: "Used to ship and run the products above.",
    items: ["AWS", "Google Cloud", "Firebase", "Docker", "Kubernetes", "CI/CD"],
  },
];

export const exploring = {
  intro:
    "These are areas I am studying now. I list them apart from my production skills so it is clear which is which.",
  groups: [
    { level: "Practising by building", topics: ["Python", "FastAPI", "Pydantic", "LLM applications"] },
    { level: "Studying, early stage", topics: ["Machine learning fundamentals", "AI system architecture"] },
  ],
  project: {
    name: "DevMentor AI",
    label: "How I practise",
    description:
      "I built this AI engineering tutor to study with. Building it taught me FastAPI, Pydantic and how to check what a model returns.",
  },
};

export const experience = [
  {
    title: "Senior Mobile Application Developer",
    org: "Devno Sol",
    place: "Lahore",
    dates: "Feb 2026 to present",
    points: [
      "Lead the Flutter app for LifeScribe, including the feature that turns a photo into a short video.",
      "Lead the React Native app for Yacht Week.",
    ],
  },
  {
    title: "Freelance Flutter Developer",
    org: "DevStive",
    place: "Lahore",
    dates: "Jul 2026 to Dec 2026",
    points: [
      "Led the patient app for Saleem Memorial Hospital, including an AI assistant that answers from the hospital's own information.",
    ],
  },
  {
    title: "Mobile Application Developer",
    org: "DevStive",
    place: "Lahore",
    dates: "Jun 2025 to Feb 2026",
    points: [
      "Led the Flutter app for Asaan Kharidari, an offline-first app for buying stationery, in English and Urdu.",
    ],
  },
  {
    title: "Mobile Application Developer",
    org: "Digital Stationz",
    place: "Lahore, for Easy Clean Up B.V. in the Netherlands",
    dates: "Dec 2024 to Jun 2025",
    points: [
      "Shipped three Flutter apps for a cleaning company: task management, container tracking and a workforce platform with GPS attendance.",
      "Built separate workflows for managers, supervisors and workers, and moved older Java modules to Flutter.",
    ],
  },
  {
    title: "Mobile Application Developer",
    org: "Royal Monarch Industries",
    place: "Lahore",
    dates: "Dec 2023 to Dec 2024",
    points: ["Developed Flutter features from state management and reusable widgets through code review and Google Play release preparation."],
  },
  {
    title: "Mobile App Development Intern",
    org: "Royal Monarch Industries",
    place: "Lahore",
    dates: "Jun 2023 to Nov 2023",
    points: ["Built responsive interface components, Firebase integrations and shared widget libraries."],
  },
  {
    title: "Freelance Full Stack Developer",
    org: "Self-employed",
    place: "Lahore",
    dates: "Mar 2023 to Jul 2025",
    points: ["Delivered mobile and web projects alongside my roles, including EV-Go, an electric bike and scooter rental app."],
  },
];

export const moreWork = [
  {
    name: "Easy Personeel",
    id: "easy-personeel",
    screens: ["easy-personeel-home", "easy-personeel-time", "easy-personeel-containers", "easy-personeel-language", "easy-personeel-login"],
    alt: "Easy Personeel app: home, time tracking, container request, language and login screens",
    description: "Workforce app for a Dutch cleaning company, with GPS attendance, tasks and resource requests.",
    tech: "Flutter, Firebase",
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.digitalstations.digitalstations" }],
  },
  {
    name: "DCS, Digital Clean Solution",
    id: "dcs",
    banners: [
      { src: "dcs-worker", alt: "DCS worker app artwork: daily tasks, attendance, leave and work history" },
      { src: "dcs-supervisor", alt: "DCS supervisor app artwork: projects, leave approval, replacements and ratings" },
    ],
    description: "Companion app to Easy Personeel for the same company, sharing its real-time data.",
    tech: "Flutter, Firebase",
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.digitalcleansolution.nl" }],
  },
  {
    name: "EV-Go",
    id: "ev-go",
    description: "Electric bike and scooter rental with live ride tracking and QR unlock. An earlier project.",
    tech: "Flutter, Firebase, Google Maps",
    note: "Top 10 finalist, World Startup Championship 2025",
    links: [],
  },
];

export const education = {
  degree: "BS in Computer Science",
  school: "Riphah International University, Lahore",
  dates: "2021 to 2025",
  gpa: "3.61 / 4.0",
  honours: "Dean's List and Chancellor's List",
};

export const award = {
  title: "Top 10 finalist at the World Startup Championship 2025",
  detail: "With EV-Go, an electric bike and scooter rental app.",
};

export const achievements = [
  { title: "3rd place, ZindigiFest", detail: "2024 to 2025" },
  { title: "3rd place, Riphah Business Idea Competition", detail: "2024 to 2025" },
];

// The first four show on the page; the rest sit behind "All certifications".
export const certifications = [
  { title: "Machine Learning Deep Fundamentals", org: "Coursera", year: "2025" },
  { title: "Databases and SQL for Data Science with Python", org: "IBM", year: "2023" },
  { title: "AWS Academy Cloud Foundations", org: "AWS Academy", year: "2023" },
  { title: "Artificial Intelligence", org: "Riphah International University", year: "2024" },
  { title: "Cyber Threat Management", org: "Cisco Networking Academy", year: "2025" },
  { title: "Flutter and Dart Complete Guide", org: "Udemy", year: "2024" },
  { title: "Flutter Essentials", org: "Google Cloud Skills Boost", year: "2024" },
  { title: "Developing a Google SRE Culture", org: "Google", year: "2024" },
  { title: "Building a Dynamic Web App using PHP & MySQL", org: "Coursera", year: "2024" },
  { title: "Building Web Applications in PHP", org: "University of Michigan", year: "2023" },
  { title: "OOP in Java", org: "University of Illinois", year: "2024" },
  { title: "Approximation Algorithms", org: "EIT Digital", year: "2024" },
  { title: "Business Model Innovation", org: "HEC Paris", year: "2024" },
  { title: "Developing Innovative Ideas for New Companies", org: "University of Maryland", year: "2024" },
  { title: "C++ Basics: Selection and Iteration", org: "Coursera", year: "2022" },
];
