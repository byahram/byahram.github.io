import type { CompetencyId } from "../types/career";

interface Experience {
  company: string;
  period: string;
  employment: string;
  team?: string;
  focus: string;
  responsibilities: readonly { competency: CompetencyId; description: string }[];
  technologies: readonly string[];
}

export const experience: readonly Experience[] = [
  {
    company: "Triup",
    period: "2026.01.21 – Present",
    employment: "Freelance",
    focus: "Full-Stack Development · AI Integration · SaaS",
    responsibilities: [
      { competency: "performance-devops", description: "SEO·GEO 진단 및 개선 기능 개발" },
    ],
    technologies: ["Next.js", "NestJS", "PHP", "CodeIgniter", "FastAPI", "n8n"],
  },
  {
    company: "Once Interactive",
    period: "2024.03.04 – 2025.04.30",
    employment: "Full-time",
    team: "개발팀 / 대리",
    focus: "Frontend Development · Performance · Technical SEO",
    responsibilities: [
      { competency: "backend-api-engineering", description: "JWT 인증과 권한별 접근 제어 구현" },
    ],
    technologies: ["Vue.js", "Nuxt.js", "Pinia", "Vue Router", "Axios", "Jenkins"],
  },
  {
    company: "CTK",
    period: "2022.11 – 2024.02",
    employment: "Full-time",
    focus: "B2B Platform · Frontend & API Integration",
    responsibilities: [
      { competency: "backend-api-engineering", description: "PHP Laravel 기능 개발과 API 연동, 상품 등록·글로벌 회원가입 및 CMS 콘텐츠·배너·회원 관리 개발" },
    ],
    technologies: ["Vue.js", "Vuex", "PHP", "Laravel", "REST API"],
  },
];

export function orderResponsibilities(responsibilities: Experience["responsibilities"], priority: readonly CompetencyId[]) {
  const ranks = new Map(priority.map((id, index) => [id, index]));
  return [...responsibilities].sort((a, b) =>
    (ranks.get(a.competency) ?? priority.length) - (ranks.get(b.competency) ?? priority.length),
  );
}
