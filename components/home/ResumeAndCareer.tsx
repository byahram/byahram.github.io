const expertise = [
  { title: "Frontend", description: "기업용 웹 애플리케이션의 사용자 인터페이스와 흐름을 개발합니다.", technologies: "React · Next.js · Vue.js" },
  { title: "Backend", description: "Backend API, 데이터베이스, 접근 제어를 연결해 시스템을 통합합니다.", technologies: "NestJS · FastAPI · PostgreSQL" },
  { title: "AI", description: "LLM 기반 서비스를 통합하고 번역·검색 워크플로를 개발합니다.", technologies: "LangGraph · RAG · OpenAI API" },
] as const;

const career = [
  { company: "Triup", period: "Jan 2026 – Present", role: "Freelance Software Engineer", responsibility: "기업용 웹 도구, 백엔드 API 및 AI 기능 개발" },
  { company: "Once Interactive", period: "Mar 2024 – Apr 2025", role: "Frontend Developer", responsibility: "기업용 교육 플랫폼 재구축 및 웹 서비스 개발" },
  { company: "CTK", period: "Nov 2022 – Feb 2024", role: "Frontend Developer", responsibility: "글로벌 B2B 플랫폼의 고객·파트너·관리자 기능 개발" },
] as const;

export function HomeExpertise() {
  return (
    <section id="expertise" className="editorial-section" aria-labelledby="expertise-title">
      <span id="resume" className="editorial-legacy-anchor" aria-hidden="true" />
      <h2 id="expertise-title" tabIndex={-1}>Expertise</h2>
      <div className="editorial-expertise">
        {expertise.map((area) => (
          <article key={area.title}>
            <h3>{area.title}</h3>
            <p lang="ko">{area.description}</p>
            <p className="editorial-tech">{area.technologies}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function HomeCareer() {
  return (
    <section id="career" className="editorial-section" aria-labelledby="career-title">
      <h2 id="career-title" tabIndex={-1}>Career</h2>
      <div className="editorial-career">
        {career.map((job) => (
          <article key={job.company}>
            <p className="editorial-meta">{job.period}</p>
            <div>
              <h3>{job.company}</h3>
              <p className="editorial-career-role">{job.role}</p>
              <p lang="ko">{job.responsibility}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
