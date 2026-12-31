// Project cards on the home page and the /work/<slug>/ case studies.
// Client apps have no `overview`, so they get a card and no page: only what the stores already show, plus my role.
// `posters` are base names in public/posters, three per project, as -800 webp. Projects without public
// artwork are drawn in components/Illustrations.jsx. Band colours are in index.css.

export const caseStudies = [
  {
    slug: "lifescribe",
    name: "LifeScribe",
    category: "AI consumer product",
    status: "Live on the App Store and Google Play",
    summary:
      "An app that turns spoken memories into written, illustrated and narrated chapters, then collects them into a book for the family.",
    contribution:
      "Main engineer, leading the Flutter app, including the feature that turns a photo into a short video.",
    how: "People speak, type or photograph an old page. AI writes and illustrates the chapter, and their own cloned voice can read it back.",
    hardest: "Joining speech, writing, pictures and voice in one app that still feels simple to older people.",
    outcome: "Live on both stores, with paid subscriptions.",
    tech: ["Flutter", "Dart", "Hosted AI models"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/lifescribe-ai/id6748668258" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.trylifescribe.lifebook" },
    ],
    posters: [
      { src: "lifescribe-1", alt: "Your stories, written like literature. A finished LifeScribe chapter as a PDF" },
      { src: "lifescribe-2", alt: "Your voice goes in, a written, illustrated chapter comes out" },
      { src: "lifescribe-3", alt: "A finished book, shown beside its list of chapters" },
    ],
  },
  {
    slug: "saleem-memorial-hospital",
    name: "Saleem Memorial Hospital",
    category: "Patient app with an AI assistant",
    status: "Live on the App Store and Google Play",
    summary:
      "The patient app for a hospital in Lahore. Patients book appointments, open their lab reports and prescriptions, and ask an AI assistant about doctors, prices and services.",
    contribution: "I led the project, from the app itself to its AI assistant.",
    how: "The app searches the hospital's own content first. Gemini writes an answer from it, and code checks the facts before the patient sees them.",
    hardest: "Making sure the assistant never invents a doctor, a price or a phone number.",
    outcome: "Live on both stores. The rebuilt app was released as version 2.0.",
    tech: ["Flutter", "Riverpod", "Gemini", "REST APIs", "Firebase"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/saleem-memorial-hospital/id1629207238" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.healthcloudpk.smh" },
    ],
    phones: ["smh-home", "smh-upload", "smh-sign-in"],
    screensAlt: "Saleem Memorial Hospital app: home, document upload and sign-in screens",
    role: "Lead Flutter and AI developer",
    period: "2026, freelance for DevStive",
    overview:
      "The app brings appointments, lab reports, prescriptions, visit records and health packages into one place. The assistant answers everyday questions, such as which doctor to see or what a test costs, using the hospital's own information. It understands English and Urdu, including Urdu typed in English letters.",
    problem:
      "Patients describe things in their own words and often mix two languages. A general chatbot would answer confidently even when it is wrong, and in a hospital that is not acceptable. The assistant had to answer from the hospital's information or say that it does not know.",
    responsibilities: [
      "The AI assistant: search, prompts, answer checks, fallbacks and the chat screens.",
      "Appointment booking with live doctor availability.",
      "Lab reports, prescriptions, visit records and document upload.",
      "Sign-up, sign-in with a one-time code, and guest access.",
      "Automated tests, and releases to both stores.",
    ],
    architecture: {
      title: "How the assistant answers",
      intro: "The app finds the right information first, and checks the answer before the patient sees it.",
      layers: [
        { name: "Question", detail: "ID numbers, phone numbers and emails are removed" },
        { name: "Search", via: "Clean text", detail: "Hospital website content, live doctor list and prices" },
        { name: "Gemini", via: "Best passages", detail: "Writes an answer from those passages" },
        { name: "Checks", via: "Draft answer", detail: "Facts are compared with the source and scored" },
      ],
    },
    decisions: [
      { title: "Score answers in code", detail: "Models are poor judges of their own accuracy. The app calculates its own confidence score and never shows a weak AI answer." },
      { title: "Simple search on the phone", detail: "Keyword search over the hospital's content runs on the device. It is quick and needs no extra service." },
      { title: "Always give a way forward", detail: "When the assistant is unsure, it says so and offers the helpline instead of guessing." },
    ],
    challenges: [
      { problem: "A language model can invent a doctor or a price that sounds right.", solution: "Names, prices, phone numbers, times and links in an answer must appear in the source. If one does not, the answer is not shown." },
      { problem: "The main model was sometimes overloaded and slow.", solution: "The app switches to a lighter model for a while, and falls back to saved answers if both fail." },
      { problem: "It was hard to tell whether a change made the assistant better or worse.", solution: "I wrote a set of 80 test questions. The tests also use a fake model that makes things up on purpose, to prove the checks catch it." },
    ],
    results: ["Version 2.0 is live on the App Store and Google Play.", "One assistant for doctors, prices, services and help with the app, in English and Urdu."],
  },
  {
    slug: "devmentor-ai",
    name: "DevMentor AI",
    category: "AI engineering tutor",
    status: "Live on the web, a working personal project",
    summary: "A personal AI tutor that finds your level, teaches AI engineering over 100 days, reviews your code and keeps your scores.",
    contribution: "I designed and built it, from the prompts and the Python server to the website and its tests.",
    how: "The AI model suggests a score, a schema checks it, and ordinary code applies the rules. The engine runs as a Python server, or in TypeScript inside the browser.",
    hardest: "Getting scores from a language model that are always complete, valid and safe to save.",
    outcome: "A working app that anyone can open and use with their own Gemini, DeepSeek or OpenAI key. It is not a commercial product.",
    tech: ["Python", "FastAPI", "Pydantic", "React", "TypeScript", "OpenAI SDK", "Playwright"],
    links: [{ label: "Open the app", href: "https://devmentor-ai-app.vercel.app/" }],
    screens: ["devmentor-today", "devmentor-roadmap", "devmentor-practice"],
    screensAlt: "DevMentor AI: today's lesson, the 100-day roadmap and practice drills",
    role: "Designer and developer",
    period: "December 2026, personal project",
    overview:
      "DevMentor AI teaches AI engineering in 100 days and 11 phases, from Python tooling to retrieval, agents, evaluation and serving. A short diagnostic sets the starting day. Lessons, quizzes, code reviews and mock interviews are chats with a language model, and each finished session is scored.",
    problem:
      "A general chatbot forgets where you are, gives away answers and praises everything. DevMentor follows a plan, asks before it tells, and keeps an honest record of what the learner can and cannot do.",
    responsibilities: [
      "Teaching rules and prompts for lessons, quizzes, interviews and code review.",
      "Streamed replies from Gemini, DeepSeek, OpenAI or a local model through Ollama.",
      "Session scoring, with every model answer checked against a Pydantic schema.",
      "A Python editor that runs code inside the browser.",
      "A second version of the engine in TypeScript, so the website needs no server.",
    ],
    architecture: {
      intro: "One interface runs on two engines. On your own computer it talks to a FastAPI server. On the web, the same rules run in the browser and progress stays there.",
      layers: [
        { name: "React interface", detail: "Lessons, roadmap, practice and code editor" },
        { name: "Tutor engine", via: "Chat and code", detail: "FastAPI on a computer, TypeScript on the web" },
        { name: "AI provider", via: "Streamed replies", detail: "Gemini, DeepSeek, OpenAI or a local model" },
        { name: "Progress record", via: "Checked scores", detail: "Local files, or the browser's own storage" },
      ],
    },
    decisions: [
      { title: "Bring your own key", detail: "Each person adds their own AI key, which is kept on their device. There is no shared key to leak or pay for." },
      { title: "Validate before saving", detail: "A score is only saved after it passes a schema, so one bad model answer cannot damage the record." },
      { title: "Test with a fake AI", detail: "Automated tests use a stand-in model, so they are repeatable and cost nothing to run." },
    ],
    challenges: [
      { problem: "Models sometimes return broken or incomplete JSON.", solution: "The answer is validated. If it fails, the model sees the exact error and gets one chance to correct it. If that fails too, the chat is kept and nothing is saved." },
      { problem: "A model might call a topic mastered too early.", solution: "The model only makes a suggestion. Code decides, and a topic counts as mastered only when the learner recalls it again in a later session." },
      { problem: "Free AI models are often busy or over their limit.", solution: "The engine sets a busy model aside for five minutes, tries the next one, and explains any remaining problem in a plain sentence." },
      { problem: "The Python and TypeScript engines could slowly drift apart.", solution: "A test gives both the same cases and fails when their answers differ." },
    ],
    results: ["A working app, live on the web and free to try with your own AI key.", "I use it for my own study."],
  },
  {
    slug: "yacht-week",
    name: "Yacht Week",
    category: "Event app",
    status: "Live on the App Store and Google Play",
    summary:
      "The official Yacht Week app. Guests use it for their itinerary, event feed, yacht crew and chat.",
    contribution:
      "I lead the React Native app.",
    how: "One React Native app in TypeScript, for both iOS and Android.",
    hardest: "Keeping the whole week in one place: the plan, the news, the people and the chat.",
    outcome: "Live on both stores as the official Yacht Week app.",
    tech: ["React Native", "TypeScript"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/yacht-week/id964320988" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=org.day8experiences.app" },
    ],
    posters: [
      { src: "yacht-week-1", alt: "Every moment, planned. The itinerary for a week in Croatia" },
      { src: "yacht-week-2", alt: "Your Yacht Week starts here. The event news feed" },
      { src: "yacht-week-3", alt: "Get to know your skipper. A skipper profile" },
    ],
  },
  {
    slug: "asaan-kharidari",
    name: "Asaan Kharidari",
    category: "Bilingual stationery buying app",
    status: "In development",
    summary:
      "An app in Urdu and English for buying stationery: plan purchases, share lists and record prices, with or without a connection.",
    contribution:
      "I led the Flutter app, from its structure to offline sync.",
    how: "Screens read from a database on the phone. Changes wait in a queue and reach the server when the connection returns.",
    hardest: "Keeping a shared list correct when two people edit it and one is offline.",
    outcome: "In development. Offline lists and sync are built, but it is not released yet.",
    tech: ["Flutter", "Riverpod", "Freezed", "SQLite", "Socket.IO", "PostgreSQL"],
    links: [],
    role: "Lead Flutter developer",
    period: "Started 2025, at DevStive",
    overview:
      "Asaan Kharidari, which means easy shopping, is mainly for stationery. It helps people plan what to buy, work from a shared list and see what they paid last time. The whole interface works in both English and Urdu.",
    problem:
      "People shop in markets where the signal is poor, and two people often work from the same list. The app has to keep working offline and still agree with everyone else once it reconnects.",
    responsibilities: [
      "App architecture, state management and code generation setup.",
      "Offline storage and the queue that syncs changes later.",
      "Shared lists with invitations, permissions and live updates.",
      "English and Urdu interface, including voice search in both languages.",
      "Reminders, PDF export and price history.",
    ],
    architecture: {
      intro: "The client is organised by feature, with thin screens and logic in view models (MVVM). The backend is a separate project.",
      layers: [
        { name: "Screens", detail: "Flutter, English and Urdu" },
        { name: "View models", via: "User actions", detail: "Generated Riverpod providers and immutable Freezed state" },
        { name: "Repositories", via: "Requests", detail: "Local SQLite first, then the network" },
        { name: "Backend", via: "Sync when online", detail: "Node.js API, PostgreSQL and Socket.IO updates" },
      ],
    },
    decisions: [
      { title: "Local data first", detail: "Screens read from the database on the phone, so the app opens and works the same with or without a signal." },
      { title: "Generated state code", detail: "Riverpod Generator and Freezed remove repeated code and catch mistakes at compile time." },
      { title: "Organise by feature", detail: "Each feature keeps its screens, state and data together, which makes it easier to change one without touching the others." },
    ],
    challenges: [
      { problem: "Changes made offline must reach the server once, in the right order.", solution: "Each change is written to a queue on the phone and sent when the connection returns." },
      { problem: "Someone can lose access to a shared list while their phone is offline.", solution: "When access is removed, the app clears its local copy of that list." },
    ],
    results: ["In development. It has not been released to the public stores."],
  },
];
