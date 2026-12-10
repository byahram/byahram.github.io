import type { ReactNode } from "react";
import { globalActivities } from "@/data/activities";
import { builderthonAward } from "@/data/awards";
import { certifications } from "@/data/certifications";
import { academicEducation, aiEducation } from "@/data/education";
import { experience } from "@/data/experience";
import { githubProfileUrl, primaryProfile, profile } from "@/data/profile";
import { gec } from "@/data/projects/personal/gec";
import { janggun } from "@/data/projects/personal/janggun";
import { mindlog } from "@/data/projects/personal/mindlog";
import { skills } from "@/data/skills";
import { englishExperience, englishProjects, resumePageTitles, type ResumeLanguage } from "./resume-language";

const additionalResponsibilities: Readonly<Record<string, readonly string[]>> = {
  Triup: [
    "Next.js로 SaaS·CRM 웹 애플리케이션을 개발하고, NestJS로 설정·데이터 관리 API를 구현했습니다.",
    "PHP·CodeIgniter 기반 기존 기능을 개선하고 신규 서비스 기능을 개발했습니다.",
    "n8n·LLM을 활용한 상담 자동화와 FastAPI 기반 다국어 번역, RAG 기반 CRM 기능을 개발했습니다.",
  ],
  "Once Interactive": [
    "Vue.js 3로 기술교육 아카데미 SPA를 개발하고 Pinia·Vue Router·Axios로 상태, 라우팅, API 연동을 관리했습니다.",
    "API 요청을 병렬화하고 캐싱을 적용했으며 Jenkins CI/CD를 구축·운영했습니다.",
    "기업 웹사이트를 개발·유지보수하고 Nuxt.js SSR과 기술 SEO를 개선했습니다.",
  ],
  CTK: [
    "Vue.js와 Vuex로 글로벌 B2B 플랫폼의 프론트엔드를 개발하고 유지보수했습니다.",
    "사이트맵과 robots.txt를 정비해 검색엔진 크롤링을 개선하고, 미국 주문 이행 시스템을 기술 지원했습니다.",
  ],
};

const projects = [janggun, mindlog, gec];
const skillGroups = [
  ["Languages", skills.languages.technologies],
  ["Frontend", [...skills.frontend.technologies, ...skills.state.technologies]],
  ["Backend", skills.backend.technologies],
  ["AI Integration", skills.ai.technologies],
  ["Database", skills.database.technologies],
  ["DevOps & Tools", skills.devops.technologies],
] as const;

function Entry({ title, period, children }: { title: string; period?: string; children?: ReactNode }) {
  return (
    <div className="resume-entry">
      <div className="resume-entry-heading">
        <h3>{title}</h3>
        {period && <span>{period}</span>}
      </div>
      {children}
    </div>
  );
}

function ResumeSheet({ pageNumber, language, children }: { pageNumber: number; language: ResumeLanguage; children: ReactNode }) {
  return (
    <article className="a4-page resume-page" aria-label={resumePageTitles[language][pageNumber - 1]} lang={language} data-page-number={pageNumber}>
      {children}
      <footer className="resume-page-number" aria-label={language === "ko" ? `${pageNumber}페이지` : `Page ${pageNumber}`}>{pageNumber}</footer>
    </article>
  );
}

export function ResumeExperiencePage({ pageNumber, language }: { pageNumber: number; language: ResumeLanguage }) {
  const korean = language === "ko";
  return (
    <ResumeSheet pageNumber={pageNumber} language={language}>
      <header className="resume-intro">
        <h1 id="resume-name">{korean ? profile.koreanName : profile.englishName}</h1>
        <p>{korean ? "프론트엔드 기반 풀스택 개발자" : primaryProfile.role}</p>
        <div className="resume-links">
          <a href={githubProfileUrl}>GitHub</a>
          <a href="/portfolio/">{korean ? "포트폴리오" : "Portfolio Website"}</a>
        </div>
      </header>

      <section aria-labelledby="resume-summary">
        <h2 id="resume-summary">{korean ? "프로필" : "Professional Summary"}</h2>
        <p>{korean ? primaryProfile.summary[0] : "Full-stack developer with a frontend background and experience in backend and AI services. Built SPA and SSR applications with Vue.js and Nuxt.js and develops full-stack services with Next.js, NestJS, and Python FastAPI."}</p>
      </section>

      <section aria-labelledby="resume-experience">
        <h2 id="resume-experience">{korean ? "실무 경력" : "Experience"}</h2>
        {experience.map(({ company, period, employment, team, focus, responsibilities }) => {
          const english = englishExperience[company as keyof typeof englishExperience];
          const original = responsibilities.map(({ description }) => description);
          const bullets = !korean && english ? english.bullets : [...original, ...(additionalResponsibilities[company] ?? [])];
          const role = !korean && english ? english.role : [employment === "Freelance" ? "프리랜서" : "정규직", team, focus].filter(Boolean).join(" · ");
          return (
            <Entry key={company} title={company} period={period}>
              <p>{role}</p>
              <ul>{bullets.map((text) => <li key={text}>{text}</li>)}</ul>
            </Entry>
          );
        })}
      </section>

      <section aria-labelledby="resume-skills">
        <h2 id="resume-skills">{korean ? "기술" : "Skills"}</h2>
        <dl className="resume-skills">
          {skillGroups.map(([label, technologies], index) => (
            <div key={label}>
              <dt>{korean ? ["언어", "프론트엔드", "백엔드", "AI 연동", "데이터베이스", "DevOps 및 도구"][index] : label}</dt>
              <dd>{technologies.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
    </ResumeSheet>
  );
}

export function ResumeQualificationsPage({ pageNumber, language }: { pageNumber: number; language: ResumeLanguage }) {
  const korean = language === "ko";
  return (
    <ResumeSheet pageNumber={pageNumber} language={language}>
      <header className="resume-continuation">
        <strong>{korean ? profile.koreanName : profile.englishName}</strong>
        <span>{korean ? "이력서" : "Resume"}</span>
      </header>

      <section aria-labelledby="resume-projects">
        <h2 id="resume-projects">{korean ? "대표 프로젝트" : "Selected Projects"}</h2>
        {projects.map(({ id, title, subtitle, period, techStack, responsibilities }) => {
          const english = !korean ? englishProjects[id as keyof typeof englishProjects] : undefined;
          return (
            <Entry key={id} title={english?.title ?? title} period={period}>
              <p>{english?.subtitle ?? subtitle} · {techStack?.join(", ")}</p>
              <ul>{(english?.bullets ?? responsibilities.map(({ text }) => text)).map((text) => <li key={text}>{text}</li>)}</ul>
            </Entry>
          );
        })}
      </section>

      <section aria-labelledby="resume-education">
        <h2 id="resume-education">{korean ? "학력 및 교육" : "Education"}</h2>
        {academicEducation.map(({ title, period, detail }, index) => (
          <Entry key={title} title={title} period={period}><p>{korean ? ["컴퓨터과학 학사 졸업", detail][index] : [detail, "Accounting coursework before transfer"][index]}</p></Entry>
        ))}
        {aiEducation.map(({ title, period, focus, detail }, index) => (
          <Entry key={title} title={title} period={period}><p>{focus} · {korean ? detail : ["Studied NLP with Transformer, BERT, and GPT and collaborated on AI projects.", "Studied Python, CNNs, RNNs, and TensorFlow."][index]}</p></Entry>
        ))}
      </section>

      <section aria-labelledby="resume-certifications">
        <h2 id="resume-certifications">{korean ? "자격증" : "Certifications"}</h2>
        <p>{certifications.map(({ title, date }) => `${title} (${date})`).join(" · ")}</p>
      </section>

      <section aria-labelledby="resume-activities">
        <h2 id="resume-activities">{korean ? "대외활동 및 수상" : "Activities & Awards"}</h2>
        {globalActivities.map((activity) => (
          <Entry key={activity.title} title={activity.title} period={activity.date}>
            {"detail" in activity && <p>{korean ? activity.detail : "Provided Java learning support and mentoring."}</p>}
          </Entry>
        ))}
        <Entry title={builderthonAward.title} period={builderthonAward.date}>
          <p>{korean ? builderthonAward.detail : "Developed an AI-powered media analysis MVP."}</p>
        </Entry>
      </section>
    </ResumeSheet>
  );
}
