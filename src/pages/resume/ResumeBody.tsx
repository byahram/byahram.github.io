import type { ReactNode } from "react";
import {
  academicEducation, aiEducation, builderthonAward, certifications, experience,
  githubProfileUrl, globalActivities, profile, profileSummary, projects, skills,
} from "./data";
import {
  englishAward, englishCertificationTitles, englishInternationalExperience, englishProfiles, englishProjectOrder,
  englishProjects, getEnglishExperience, getEnglishSkills, formatEnglishResumeDate,
  type EnglishResumePosition, type ResumeLanguage,
} from "./english";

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

function EnglishExperiencePage({ position }: { position: EnglishResumePosition }) {
  return (
    <>
      <header className="resume-intro">
        <h2>{profile.englishName}</h2>
        <p>{englishProfiles[position].title}</p>
        <div className="resume-links">
          <a href={githubProfileUrl}>GitHub</a>
          <span aria-hidden="true">·</span>
          <a href="https://byahram.github.io/">Portfolio Website</a>
        </div>
      </header>

      <section aria-labelledby="resume-summary">
        <h2 id="resume-summary">Professional Summary</h2>
        <p>{englishProfiles[position].summary}</p>
      </section>

      <section aria-labelledby="resume-experience">
        <h2 id="resume-experience">Professional Experience</h2>
        {getEnglishExperience(position).map(({ company, role, period, bullets }) => (
          <Entry key={company} title={company} period={period}>
            <p>{role}</p>
            <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          </Entry>
        ))}
      </section>
      <section aria-labelledby="resume-skills">
        <h2 id="resume-skills">Technical Skills</h2>
        <dl className="resume-skills">
          {getEnglishSkills(position).map(([label, technologies]) => (
            <div key={label}><dt>{label}</dt><dd>{technologies}</dd></div>
          ))}
        </dl>
      </section>
    </>
  );
}

function EnglishQualificationsPage({ position }: { position: EnglishResumePosition }) {
  const degree = academicEducation[0];
  return (
    <>
      <header className="resume-continuation">
        <strong>{profile.englishName}</strong>
        <span>Resume</span>
      </header>

      <section aria-labelledby="resume-projects">
        <h2 id="resume-projects">Selected Projects</h2>
        {englishProjectOrder[position].map((id) => {
          const project = englishProjects[id];
          const bullets = "bullets" in project ? project.bullets : [project[position]];
          return (
            <Entry key={id} title={project.title} period={project.period}>
              <p className="resume-entry-context">{project.role}</p>
              <p className="resume-entry-overview">{project.overview}</p>
              <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            </Entry>
          );
        })}
      </section>

      <section aria-labelledby="resume-education">
        <h2 id="resume-education">Education</h2>
        <Entry title={degree.title} period={formatEnglishResumeDate(degree.period.split(" – ").at(-1) ?? degree.period)}>
          <p>Bachelor of Science in Computer Science</p>
          <p>Boise, Idaho, United States</p>
        </Entry>
      </section>

      <section aria-labelledby="resume-certifications" className="resume-certifications">
        <h2 id="resume-certifications">Certifications</h2>
        {certifications.map(({ title, date }) => (
          <Entry key={title} title={englishCertificationTitles[title as keyof typeof englishCertificationTitles] ?? title}
            period={formatEnglishResumeDate(date)} />
        ))}
      </section>

      <section aria-labelledby="resume-awards">
        <h2 id="resume-awards">Awards</h2>
        <Entry title={englishAward.title}>
          <p className="resume-entry-context">{englishAward.role}</p>
          <p>{englishAward.detail}</p>
        </Entry>
      </section>

      <section aria-labelledby="resume-international">
        <h2 id="resume-international">International Experience</h2>
        {englishInternationalExperience.map(({ title, detail, location, period }) => (
          <Entry key={title} title={title} period={period}>
            <p className="resume-entry-context">{location}</p>
            <p>{detail}</p>
          </Entry>
        ))}
      </section>
    </>
  );
}

export function ResumeExperiencePage({ language, position }: { language: ResumeLanguage; position: EnglishResumePosition }) {
  if (language === "en") return <EnglishExperiencePage position={position} />;
  return (
    <>
      <header className="resume-intro">
        <h2>{profile.koreanName}</h2>
        <p>프론트엔드 기반 풀스택 개발자</p>
        <div className="resume-links">
          <a href={githubProfileUrl}>GitHub</a>
          <a href="/portfolio/">포트폴리오</a>
        </div>
      </header>

      <section aria-labelledby="resume-summary">
        <h2 id="resume-summary">프로필</h2>
        <p>{profileSummary}</p>
      </section>

      <section aria-labelledby="resume-experience">
        <h2 id="resume-experience">실무 경력</h2>
        {experience.map(({ company, period, employment, team, focus, responsibilities }) => {
          const bullets = [...responsibilities, ...(additionalResponsibilities[company] ?? [])];
          const role = [employment === "Freelance" ? "프리랜서" : "정규직", team, focus].filter(Boolean).join(" · ");
          return (
            <Entry key={company} title={company} period={period}>
              <p>{role}</p>
              <ul>{bullets.map((text) => <li key={text}>{text}</li>)}</ul>
            </Entry>
          );
        })}
      </section>

      <section aria-labelledby="resume-skills">
        <h2 id="resume-skills">기술</h2>
        <dl className="resume-skills">
          {skillGroups.map(([label, technologies], index) => (
            <div key={label}>
              <dt>{["언어", "프론트엔드", "백엔드", "AI 연동", "데이터베이스", "DevOps 및 도구"][index]}</dt>
              <dd>{technologies.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}

export function ResumeQualificationsPage({ language, position }: { language: ResumeLanguage; position: EnglishResumePosition }) {
  if (language === "en") return <EnglishQualificationsPage position={position} />;
  return (
    <>
      <header className="resume-continuation">
        <strong>{profile.koreanName}</strong>
        <span>이력서</span>
      </header>

      <section aria-labelledby="resume-projects">
        <h2 id="resume-projects">대표 프로젝트</h2>
        {projects.map(({ id, title, subtitle, period, techStack, responsibilities }) => (
          <Entry key={id} title={title} period={period}>
            <p>{subtitle} · {techStack?.join(", ")}</p>
            <ul>{responsibilities.map(({ text }) => <li key={text}>{text}</li>)}</ul>
          </Entry>
        ))}
      </section>

      <section aria-labelledby="resume-education">
        <h2 id="resume-education">학력 및 교육</h2>
        {academicEducation.map(({ title, period, detail }, index) => (
          <Entry key={title} title={title} period={period}><p>{index === 0 ? "컴퓨터과학 학사 졸업" : detail}</p></Entry>
        ))}
        {aiEducation.map(({ title, period, focus, detail }) => (
          <Entry key={title} title={title} period={period}><p>{focus} · {detail}</p></Entry>
        ))}
      </section>

      <section aria-labelledby="resume-certifications">
        <h2 id="resume-certifications">자격증</h2>
        <p>{certifications.map(({ title, date }) => `${title} (${date})`).join(" · ")}</p>
      </section>

      <section aria-labelledby="resume-activities">
        <h2 id="resume-activities">대외활동 및 수상</h2>
        {globalActivities.map((activity) => (
          <Entry key={activity.title} title={activity.title} period={activity.date}>
            {"detail" in activity && <p>{activity.detail}</p>}
          </Entry>
        ))}
        <Entry title={builderthonAward.title} period={builderthonAward.date}>
          <p>{builderthonAward.detail}</p>
        </Entry>
      </section>
    </>
  );
}
