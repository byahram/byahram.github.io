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

function ResumeSheet({ pageNumber, label, children }: { pageNumber: number; label: string; children: ReactNode }) {
  return (
    <article className="a4-page resume-page" aria-label={label} lang="ko" data-page-number={pageNumber}>
      {children}
      <footer className="resume-page-number" aria-label={`Page ${pageNumber}`}>{pageNumber}</footer>
    </article>
  );
}

export function ResumeExperiencePage({ pageNumber }: { pageNumber: number }) {
  return (
    <ResumeSheet pageNumber={pageNumber} label="Professional Experience">
      <header className="resume-intro" lang="en">
        <h1 id="resume-name">{profile.englishName}</h1>
        <p>{primaryProfile.role}</p>
        <div className="resume-links">
          <a href={githubProfileUrl}>GitHub</a>
          <a href="/portfolio/">Portfolio Website</a>
        </div>
      </header>

      <section aria-labelledby="resume-summary">
        <h2 id="resume-summary" lang="en">Professional Summary</h2>
        <p>{primaryProfile.summary[0]}</p>
      </section>

      <section aria-labelledby="resume-experience">
        <h2 id="resume-experience" lang="en">Experience</h2>
        {experience.map(({ company, period, employment, team, focus, responsibilities }) => (
          <Entry key={company} title={company} period={period}>
            <p>{[employment, team, focus].filter(Boolean).join(" · ")}</p>
            <ul>
              {responsibilities.map(({ description }) => <li key={description}>{description}</li>)}
              {additionalResponsibilities[company]?.map((description) => <li key={description}>{description}</li>)}
            </ul>
          </Entry>
        ))}
      </section>

      <section aria-labelledby="resume-skills" lang="en">
        <h2 id="resume-skills">Skills</h2>
        <dl className="resume-skills">
          {skillGroups.map(([label, technologies]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{technologies.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
    </ResumeSheet>
  );
}

export function ResumeQualificationsPage({ pageNumber }: { pageNumber: number }) {
  return (
    <ResumeSheet pageNumber={pageNumber} label="Projects & Qualifications">
      <header className="resume-continuation" lang="en">
        <strong>{profile.englishName}</strong>
        <span>Resume</span>
      </header>

      <section aria-labelledby="resume-projects">
        <h2 id="resume-projects" lang="en">Selected Projects</h2>
        {projects.map(({ id, title, subtitle, period, techStack, responsibilities }) => (
          <Entry key={id} title={title} period={period}>
            <p>{subtitle} · {techStack?.join(", ")}</p>
            <ul>{responsibilities.map(({ text }) => <li key={text}>{text}</li>)}</ul>
          </Entry>
        ))}
      </section>

      <section aria-labelledby="resume-education">
        <h2 id="resume-education" lang="en">Education</h2>
        {academicEducation.map(({ title, period, detail }) => (
          <Entry key={title} title={title} period={period}><p>{detail}</p></Entry>
        ))}
        {aiEducation.map(({ title, period, focus, detail }) => (
          <Entry key={title} title={title} period={period}><p>{focus} · {detail}</p></Entry>
        ))}
      </section>

      <section aria-labelledby="resume-certifications">
        <h2 id="resume-certifications" lang="en">Certifications</h2>
        <p>{certifications.map(({ title, date }) => `${title} (${date})`).join(" · ")}</p>
      </section>

      <section aria-labelledby="resume-activities">
        <h2 id="resume-activities" lang="en">Activities &amp; Awards</h2>
        {globalActivities.map((activity) => (
          <Entry key={activity.title} title={activity.title} period={activity.date}>
            {"detail" in activity && <p>{activity.detail}</p>}
          </Entry>
        ))}
        <Entry title={builderthonAward.title} period={builderthonAward.date}>
          <p>{builderthonAward.detail}</p>
        </Entry>
      </section>
    </ResumeSheet>
  );
}
