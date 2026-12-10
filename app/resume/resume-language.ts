export type ResumeLanguage = "ko" | "en";

export const resumePageTitles = {
  ko: ["경력 및 기술", "프로젝트 및 자격"],
  en: ["Professional Experience", "Projects & Qualifications"],
} as const;

export function resumePdfFilename(language: ResumeLanguage) {
  return `Ahram-Kim-Resume-${language.toUpperCase()}.pdf`;
}

export const englishSummary = "Software Engineer with experience in full-stack development, AI integration, and enterprise web applications. Skilled in building web services, LLM-powered applications, RAG pipelines, and backend APIs. Experienced in developing and maintaining B2B and SaaS platforms, optimizing web performance, and collaborating with cross-functional and international teams.";

export const englishExperience = [
  {
    company: "Triup",
    role: "Freelance Software Engineer — Full-Stack & AI Engineering",
    period: "Jan 2026 – Present",
    bullets: [
      "Developed a FastAPI-based AI server, migrating n8n translation workflows to LangGraph pipelines supporting six foreign languages, terminology management, and output validation.",
      "Built LLM-powered conversational assistants, RAG data pipelines, and internal web applications using Next.js and TypeScript.",
      "Developed an end-to-end SEO and GEO diagnostic platform with 99 evaluation criteria across AI engines, backend APIs, and web applications.",
      "Secured APIs, enforced access controls, and managed atomic execution with NestJS, Redis, and Lua.",
    ],
  },
  {
    company: "Once Interactive",
    role: "Frontend Developer",
    period: "Mar 2024 – Apr 2025",
    bullets: [
      "Led the Vue.js 3 and Pinia rebuild of an enterprise training platform as sole frontend developer.",
      "Implemented JWT authentication, role-based access control, and performance optimizations through parallel API requests and client-side caching.",
      "Improved a Nuxt.js corporate site’s SSR, structured data, technical SEO, and accessibility.",
      "Built Jenkins CI/CD and reusable UI components to simplify development and deployment.",
    ],
  },
  {
    company: "CTK",
    role: "Frontend Developer",
    period: "Nov 2022 – Feb 2024",
    bullets: [
      "Built and maintained customer, partner, and admin apps for a global B2B beauty platform.",
      "Built multi-step product registration workflows with Vue.js and Vuex, international registration features, and administrative CMS tools.",
      "Improved technical SEO through metadata, sitemaps, URL structures, and initial HTML optimization.",
    ],
  },
] as const;

export const englishSkills = [
  ["Languages", "JavaScript, TypeScript, Python, PHP, Java"],
  ["Frontend", "React, Next.js, Vue.js, Nuxt.js, Tailwind CSS, Pinia, Vuex"],
  ["Backend", "Node.js, NestJS, FastAPI, Laravel, REST APIs, Prisma"],
  ["AI & Machine Learning", "LangGraph, LangChain, RAG, OpenAI API, Claude API, Prompt Engineering, PyTorch, Hugging Face, Transformers"],
  ["Data & Search", "PostgreSQL, MySQL, Redis, Supabase, Pinecone, pgvector, DynamoDB"],
  ["Automation & DevOps", "n8n, Docker, Git, GitHub Actions, Jenkins, RabbitMQ"],
  ["Web Optimization", "SEO, GEO, SSR, JSON-LD, Web Accessibility"],
] as const;

export const englishProjects = [
  {
    title: "Rewatch — AI-Powered Video Intelligence",
    period: "2026",
    role: "AI & Backend Developer · BUILDERTHON Finalist",
    overview: "An AI-powered learning platform that enables users to search video content through natural language and retrieve relevant video segments.",
    bullets: [
      "Built a pipeline for transcription, RAG retrieval, and AI answers linked to original video timestamps.",
      "Built and deployed the MVP with a cross-functional team in 96 hours and advanced to the finals.",
    ],
  },
  {
    title: "K-Heroes — Interactive AI History Simulation",
    period: "2026",
    role: "AI & Backend Developer · Public Data Application",
    overview: "An interactive learning platform combining public cultural datasets with generative AI to simulate historical decisions and explore regional heritage.",
    bullets: [
      "Developed data preprocessing and RAG retrieval pipelines using public historical and cultural datasets.",
      "Implemented AI-driven scenario generation and validation workflows for interactive historical simulations.",
    ],
  },
  { title: "One Thing! — AI Project Coaching", detail: "Built AI search, recommendations, and roadmap coaching." },
  { title: "Route-check — Travel Itinerary Validation", detail: "Built public tourism data APIs for routing, itinerary validation, and recommendations." },
  { title: "Janggun-i — Korean History RAG Application", detail: "Built dual retrieval, persona-based responses, and vLLM inference." },
  { title: "MindLog — Emotion Analysis API", detail: "Built KcELECTRA multi-task emotion classification for CPU inference." },
  { title: "GEC — Grammatical Error Correction", detail: "Fine-tuned T5 with LoRA and oversampling." },
] as const;

export const englishCertificationTitles = {
  "정보처리기사": "Engineer Information Processing",
  SQLD: "SQL Developer (SQLD)",
  ADsP: "Advanced Data Analytics Semi-Professional (ADsP)",
} as const;

const englishMonthYear = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export function formatEnglishResumeDate(date: string) {
  const [year, month] = date.split(".").map(Number);
  return year && month >= 1 && month <= 12
    ? englishMonthYear.format(new Date(Date.UTC(year, month - 1)))
    : date;
}

export const englishAward = {
  title: "BUILDERTHON 2026 — Special Award",
  role: "Fast Campus | AI & Backend Developer",
  detail: "Developed One Thing!, an AI-powered project coaching service featuring personalized roadmaps, search, and recommendations. Delivered a functional MVP within 18 hours and received a Special Award.",
} as const;

export const englishInternationalExperience = [
  {
    title: "CTK USA — WMS & Fulfillment Support",
    period: "Apr 2023",
    location: "United States",
    detail: "One-month assignment supporting WMS and fulfillment, troubleshooting, and coordinating U.S. and Korean teams.",
  },
  {
    title: "Cosmopack Asia 2023",
    period: "Nov 2023",
    location: "Hong Kong",
    detail: "Demoed CTKCLIP for global partners, answered technical questions, and supported on-site IT.",
  },
] as const;
