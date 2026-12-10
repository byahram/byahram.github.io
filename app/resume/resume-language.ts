export type ResumeLanguage = "ko" | "en";

export const resumePageTitles = {
  ko: ["경력 및 기술", "프로젝트 및 자격"],
  en: ["Professional Experience", "Projects & Qualifications"],
} as const;

export function resumePdfFilename(language: ResumeLanguage) {
  return `Ahram-Kim-Resume-${language.toUpperCase()}.pdf`;
}

export const englishSummary = "Software engineer with experience in full-stack development, AI engineering, and enterprise web applications. Builds LLM-powered services, retrieval-augmented generation (RAG) pipelines, and backend APIs for B2B and SaaS platforms. Combines frontend expertise with backend development, AI integration, and cross-functional collaboration in international environments.";

export const englishExperience = [
  {
    company: "Triup",
    role: "Freelance Software Engineer — Full-Stack & AI Engineering",
    period: "Jan 2026 – Present",
    bullets: [
      "Developed a FastAPI-based AI server and migrated n8n translation workflows to LangGraph, supporting six target languages with terminology management and output validation.",
      "Built LLM-powered conversational assistants, RAG data pipelines, and internal web tools using Next.js and TypeScript.",
      "Developed an SEO and GEO diagnostics platform spanning AI engines, backend APIs, and web applications.",
      "Improved diagnostic reliability with atomic Redis and Lua operations and NestJS API access controls.",
    ],
  },
  {
    company: "Once Interactive",
    role: "Frontend Developer",
    period: "Mar 2024 – Apr 2025",
    bullets: [
      "As sole frontend developer, led an enterprise training platform rebuild with Vue.js 3 and Pinia.",
      "Implemented JWT authentication and role-based access control, and improved load performance through parallel API requests and client-side caching.",
      "Improved a Nuxt.js corporate site’s SSR, structured data, technical SEO, and accessibility.",
      "Set up Jenkins CI/CD and built reusable UI components to streamline development and deployment.",
    ],
  },
  {
    company: "CTK",
    role: "Frontend Developer",
    period: "Nov 2022 – Feb 2024",
    bullets: [
      "Built and maintained customer, partner, and admin applications for a global B2B beauty platform.",
      "Implemented multi-step product registration workflows using Vue.js and Vuex, international user registration features, and administrative CMS tools.",
      "Improved technical SEO through metadata, sitemaps, URL structures, and initial HTML optimization.",
    ],
  },
] as const;

export const englishSkills = [
  ["Languages", "JavaScript, TypeScript, Python, PHP, Java"],
  ["Frontend", "React, Next.js, Vue.js, Nuxt.js, Tailwind CSS, Pinia, Vuex"],
  ["Backend", "Node.js, NestJS, FastAPI, Laravel, REST APIs, Prisma"],
  ["AI & Machine Learning", "LangGraph, LangChain, RAG, OpenAI API, Claude API, prompt engineering, PyTorch, Hugging Face, Transformers"],
  ["Data & Search", "PostgreSQL, MySQL, Redis, Supabase, Pinecone, pgvector, DynamoDB"],
  ["Automation & DevOps", "n8n, Docker, Git, GitHub Actions, Jenkins, RabbitMQ"],
  ["Web Optimization", "SEO, GEO, SSR, JSON-LD, web accessibility"],
] as const;

export const englishProjects = [
  {
    title: "Rewatch — AI-Powered Video Intelligence",
    period: "2026",
    role: "AI & Backend Developer · Fast Builderthon Finalist",
    overview: "An AI-powered learning platform that enables natural-language search across video content and retrieval of relevant video segments.",
    bullets: [
      "Built video transcription, semantic retrieval, and AI answers linked to source timestamps.",
      "Collaborated with a cross-functional team to deliver an MVP, advancing to the hackathon finals.",
    ],
  },
  {
    title: "K-Heroes — Interactive AI History Simulation",
    period: "2026",
    role: "AI & Backend Developer · Public Data Application",
    overview: "An interactive learning platform combining public cultural datasets with generative AI to simulate historical decisions and explore regional heritage.",
    bullets: [
      "Built data preprocessing and RAG pipelines using public historical and cultural datasets.",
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
  title: "2026 Fast Builderthon — NVIDIA Special Award",
  role: "Fast Campus | AI & Backend Developer",
  detail: "Co-developed One Thing!, an AI-powered project coaching service featuring personalized roadmaps, search, and recommendations. Our team delivered a functional MVP within 18 hours and received the NVIDIA Special Award.",
} as const;

export const englishInternationalExperience = [
  {
    title: "CTK USA — WMS & Fulfillment Support",
    period: "Apr 2023",
    location: "United States",
    detail: "Supported warehouse management system (WMS) and fulfillment operations during a one-month overseas assignment, troubleshooting system issues and coordinating with U.S. and Korean teams.",
  },
  {
    title: "Cosmopack Asia 2023",
    period: "Nov 2023",
    location: "Hong Kong",
    detail: "Demonstrated CTKCLIP to international business partners, addressed technical inquiries, and provided on-site IT support.",
  },
] as const;
