// The AI section on the home page. Production work and the personal project stay apart.
// `production` is only what runs in apps on the public stores.
export const production = [
  {
    name: "Language models",
    detail: "Connecting products to hosted models that write chapters from spoken memories, and answer questions from patients.",
    note: "Gemini and other hosted models",
  },
  {
    name: "Vision and video",
    detail: "Understanding photos with vision models, and turning still images into short videos.",
    note: "Image understanding, video generation",
  },
  {
    name: "Speech and voice",
    detail: "Live speech to text, and cloned voices for narration.",
    note: "Speech to text, voice cloning",
  },
  {
    name: "Retrieval and prompts",
    detail: "Finding the right passages first, then giving the model clear rules so it answers from them and does not invent.",
    note: "Keyword search, context, instructions",
  },
  {
    name: "Reliable output",
    detail: "Checking what a model returns before anyone sees it, then retrying or switching models when the answer is not good enough.",
    note: "Source checks, confidence scores, 80 test questions",
  },
  {
    name: "Keeping it running",
    detail: "Long jobs with visible progress, time limits, usage limits, cost tracking and errors that people can understand.",
    note: "Node.js, AWS",
  },
];

export const personal = {
  label: "Personal project",
  title: "DevMentor AI, where I learn by building",
  detail:
    "A working web app that teaches AI engineering, built on my own time. It is where I use Python for AI: a FastAPI server, answers checked with Pydantic, and one engine that works with several AI providers.",
  groups: [
    { name: "Built with", topics: ["Python", "FastAPI", "Pydantic", "Structured output", "DeepSeek, OpenAI and Ollama"] },
    { name: "Studying with it", topics: ["Machine learning fundamentals", "AI system architecture"] },
  ],
  slug: "devmentor-ai",
};
