export type ResumeLanguage = "ko" | "en";

export const resumePageTitles = {
  ko: ["경력 및 기술", "프로젝트 및 자격"],
  en: ["Professional Experience", "Projects & Qualifications"],
} as const;

export function resumePdfFilename(language: ResumeLanguage) {
  return `Ahram-Kim-Resume-${language.toUpperCase()}.pdf`;
}

export const englishExperience = {
  Triup: {
    role: "Freelance · Full-Stack Development · AI Integration · SaaS",
    bullets: [
      "Developed tools for diagnosing and improving SEO and GEO.",
      "Built a SaaS CRM web application with Next.js and APIs for configuration and data management with NestJS.",
      "Improved existing PHP and CodeIgniter features and developed new service features.",
      "Built consultation automation with n8n and LLMs, multilingual translation with FastAPI, and RAG-enabled CRM features.",
    ],
  },
  "Once Interactive": {
    role: "Full-time · Development Team, Associate (대리) · Frontend Development, Performance & Technical SEO",
    bullets: [
      "Implemented JWT authentication and role-based access control.",
      "Built a technical training SPA in Vue.js 3, using Pinia, Vue Router, and Axios for state, routing, and API integration.",
      "Parallelized API requests, introduced caching, and set up and maintained Jenkins CI/CD.",
      "Developed and maintained a corporate website and improved Nuxt.js SSR and technical SEO.",
    ],
  },
  CTK: {
    role: "Full-time · B2B Platform · Frontend & API Integration",
    bullets: [
      "Developed Laravel features and integrated APIs for product listings, international registration, and CMS content, banners, and membership.",
      "Built and maintained the frontend of a global B2B platform with Vue.js and Vuex.",
      "Updated sitemaps and robots.txt to improve crawlability and provided technical support for a U.S. fulfillment system.",
    ],
  },
} satisfies Record<string, { role: string; bullets: readonly string[] }>;

export const englishProjects = {
  janggun: {
    title: "Janggun-i (장군이)",
    subtitle: "RAG-based Korean history learning service",
    bullets: [
      "Built a dual-retrieval workflow for textbooks and historical sources.",
      "Combined retrieved evidence with historical personas to generate responses.",
      "Separated vector database retrieval from model inference with vLLM.",
    ],
  },
  mindlog: {
    title: "MindLog",
    subtitle: "Lightweight emotion analysis API",
    bullets: [
      "Built a KcELECTRA model using multi-task learning.",
      "Evaluated the trade-off between lightweight inference and emotion analysis accuracy.",
      "Optimized the model and its inference pipeline for CPUs.",
    ],
  },
  gec: {
    title: "GEC",
    subtitle: "T5 model for grammar and typo correction",
    bullets: [
      "Preprocessed real-world errors and prepared correction examples.",
      "Used oversampling to supplement underrepresented error types.",
      "Applied LoRA for parameter-efficient fine-tuning of T5.",
    ],
  },
} satisfies Record<string, { title: string; subtitle: string; bullets: readonly string[] }>;
