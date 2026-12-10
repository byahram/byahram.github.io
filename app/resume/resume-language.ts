export type ResumeLanguage = "ko" | "en";
export type EnglishResumePosition = "software" | "ai";

export const resumePageTitles = {
  ko: ["경력 및 기술", "프로젝트 및 자격"],
  en: ["Professional Experience", "Projects & Qualifications"],
} as const;

export function resumePdfFilename(language: ResumeLanguage, position: EnglishResumePosition) {
  if (language === "ko") return "Ahram-Kim-Resume-KO.pdf";
  return position === "ai" ? "ahramkim_resume-ai-en.pdf" : "ahramkim_resume-en.pdf";
}

export const englishProfiles = {
  software: {
    title: "Software Engineer | Full-Stack & AI",
    summary: "Software engineer with over three years of professional experience in full-stack development, AI engineering, and enterprise applications. Experienced in building web applications, backend APIs, LLM-powered services, RAG pipelines, and automated workflows. Holds a B.S. in Computer Science from Boise State University, with experience in cross-functional collaboration and solving real-world business challenges through software and AI.",
  },
  ai: {
    title: "Software Engineer | Enterprise AI & Workflow Automation",
    summary: "Software engineer with over three years of professional experience in enterprise software, AI engineering, and workflow automation. Experienced in building LLM-powered services, RAG pipelines, data-driven diagnostic platforms, and backend systems that address real-world business challenges. Holds a B.S. in Computer Science from Boise State University, with hands-on experience in global B2B platforms, warehouse operations support, and rapid AI prototyping.",
  },
} as const;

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
      "Built multi-step product registration, international signup, and admin CMS tools with Vue.js and Vuex.",
      "Improved technical SEO and supported U.S. warehouse management and fulfillment operations.",
    ],
  },
] as const;

const aiBullets: Record<(typeof englishExperience)[number]["company"], readonly string[]> = {
  Triup: [
    englishExperience[0].bullets[0],
    "Built LLM-powered conversational assistants, RAG data pipelines, and internal web tools to support business workflows.",
    "Developed a data-driven SEO and GEO diagnostics platform integrating AI engines, backend APIs, and web applications.",
    "Improved diagnostic system reliability through atomic Redis and Lua operations and implemented API access controls using NestJS.",
  ],
  "Once Interactive": [
    englishExperience[1].bullets[0],
    "Implemented training workflows, JWT authentication, and role-based access control.",
    "Improved load performance with parallel API requests and caching, and set up Jenkins CI/CD.",
    englishExperience[1].bullets[2],
  ],
  CTK: [
    englishExperience[2].bullets[0],
    "Built product and international user registration workflows and admin CMS tools with Vue.js and Vuex.",
    "Troubleshot WMS and fulfillment issues on site in the U.S., coordinating with U.S. and Korean teams.",
  ],
};

export function getEnglishExperience(position: EnglishResumePosition) {
  return englishExperience.map((entry) => ({
    ...entry,
    bullets: position === "ai" ? aiBullets[entry.company] : entry.bullets,
  }));
}

const englishSkills = {
  "Languages": "JavaScript, TypeScript, Python, SQL, Java, PHP",
  "Frontend": "React, Next.js, Vue.js, Nuxt.js, Tailwind CSS, Pinia, Vuex",
  "Backend": "Node.js, NestJS, FastAPI, Laravel, REST APIs, Prisma",
  "AI & Machine Learning": "LangGraph, LangChain, RAG, OpenAI API, Claude API, Prompt Engineering, PyTorch, Hugging Face, Transformers",
  "Data & Search": "PostgreSQL, MySQL, Redis, Supabase, Pinecone, pgvector, DynamoDB",
  "Automation & DevOps": "n8n, Docker, Git, GitHub Actions, Jenkins, RabbitMQ",
  "Web Optimization": "SEO, GEO, SSR, JSON-LD, Web Accessibility",
} as const;

type SkillGroup = keyof typeof englishSkills;

const aiSkills: readonly SkillGroup[] = [
  "Languages", "AI & Machine Learning", "Data & Search", "Backend",
  "Automation & DevOps", "Frontend", "Web Optimization",
];

export function getEnglishSkills(position: EnglishResumePosition) {
  const order = position === "ai" ? aiSkills : Object.keys(englishSkills) as SkillGroup[];
  return order.map((label) => [label, label === "Languages" && position === "ai"
    ? "Python, TypeScript, JavaScript, SQL, Java, PHP"
    : englishSkills[label]] as const);
}

export const englishProjects = {
  oneThing: {
    title: "One Thing! — AI Project Coaching", period: "2026", role: "AI & Backend Developer · NVIDIA Special Award",
    overview: "An AI-powered service that helps users plan projects and find relevant next steps.",
    bullets: [
      "Co-developed an AI coach with personalized project roadmaps, search, and recommendations.",
      "Collaborated with the team to deliver a functional MVP within 18 hours.",
    ],
  },
  rewatch: {
    title: "Rewatch — AI-Powered Video Intelligence", period: "2026", role: "AI & Backend Developer · Fast Builderthon Finalist",
    overview: "A learning platform for natural-language search and retrieval across video content.",
    software: "Built video transcription and RAG with semantic search and answers linked to source timestamps.",
    ai: "Built a video transcription and semantic retrieval pipeline with AI-generated answers linked to source timestamps.",
  },
  kHeroes: {
    title: "K-Heroes — Interactive AI History Simulation", period: "2026", role: "AI & Backend Developer · Public Data Application",
    overview: "A historical simulation for exploring decisions and regional heritage.",
    software: "Preprocessed public datasets for RAG and implemented AI scenario generation and validation.",
    ai: "Integrated and preprocessed public data for RAG, AI scenario generation, and validation.",
  },
} as const;

export const englishProjectOrder = {
  software: ["oneThing", "rewatch", "kHeroes"],
  ai: ["oneThing", "kHeroes", "rewatch"],
} as const;

export const otherEnglishProjects = [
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
  detail: "Received the NVIDIA Special Award for co-developing One Thing!, an AI-powered project coaching service.",
} as const;

export const englishInternationalExperience = [
  {
    title: "CTK USA — WMS & Fulfillment Support",
    period: "Apr 2023",
    location: "United States",
    detail: "Troubleshot WMS and fulfillment issues with U.S. and Korean teams during a one-month assignment.",
  },
  {
    title: "Cosmopack Asia 2023",
    period: "Nov 2023",
    location: "Hong Kong",
    detail: "Demonstrated CTKCLIP to international business partners, addressed technical inquiries, and provided on-site IT support.",
  },
] as const;
