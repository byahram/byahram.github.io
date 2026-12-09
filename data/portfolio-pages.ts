import type { PortfolioPageDefinition } from "../types/portfolio";

export const portfolioPages = [
  { id: "cover", title: "Portfolio", section: "cover", type: "cover", defaultOrder: 1 },
  { id: "resume-cover", title: "Resume", section: "resume", type: "chapter", defaultOrder: 2 },
  { id: "about-me", title: "About Me", section: "resume", type: "content", defaultOrder: 3 },
  { id: "core-competencies", title: "Core Competencies", section: "resume", type: "content", defaultOrder: 4 },
  { id: "work-experience", title: "Work Experience", section: "resume", type: "content", defaultOrder: 5 },
  { id: "education-activities", title: "Education & Activities", section: "resume", type: "content", defaultOrder: 6 },
  { id: "career-cover", title: "Career Projects", section: "career", type: "chapter", defaultOrder: 7 },
  { id: "career-project-1", title: "Web / SaaS", section: "career", type: "content", defaultOrder: 8 },
  { id: "career-project-2", title: "Web / SaaS Detail", section: "career", type: "content", defaultOrder: 9 },
  { id: "career-project-3", title: "AI 상담 자동화", section: "career", type: "content", defaultOrder: 10 },
  { id: "career-project-4", title: "LLM 다국어 번역 시스템", section: "career", type: "content", defaultOrder: 11 },
  { id: "career-project-5", title: "LLM 다국어 번역 시스템 Detail", section: "career", type: "content", defaultOrder: 12 },
  { id: "career-project-6", title: "SEO·GEO 플랫폼", section: "career", type: "content", defaultOrder: 13 },
  { id: "career-project-7", title: "SEO·GEO 플랫폼 Detail", section: "career", type: "content", defaultOrder: 14 },
  { id: "career-project-8", title: "기술교육 아카데미", section: "career", type: "content", defaultOrder: 15 },
  { id: "career-project-9", title: "전사 웹사이트", section: "career", type: "content", defaultOrder: 16 },
  { id: "career-project-10", title: "B2B 플랫폼", section: "career", type: "content", defaultOrder: 17 },
  { id: "career-project-11", title: "B2B 플랫폼 Detail", section: "career", type: "content", defaultOrder: 18 },
  { id: "personal-cover", title: "Personal Projects", section: "personal", type: "chapter", defaultOrder: 19 },
  { id: "janggun", title: "장군이 — RAG 역사 학습 서비스", section: "personal", type: "content", defaultOrder: 20 },
  { id: "mindlog", title: "MindLog — 감정 분석 API", section: "personal", type: "content", defaultOrder: 21 },
  { id: "gec", title: "GEC — 문법 교정 모델", section: "personal", type: "content", defaultOrder: 22 },
  { id: "builderthon", title: "Builderthon 2026", section: "personal", type: "content", defaultOrder: 23 },
  { id: "ai-data-competitions", title: "AI & Data Competitions", section: "personal", type: "content", defaultOrder: 24 },
  { id: "closing", title: "Thank You", section: "closing", type: "closing", defaultOrder: 25 },
] as const satisfies readonly PortfolioPageDefinition[];

export type MasterPageId = (typeof portfolioPages)[number]["id"];
