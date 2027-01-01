export const globalActivities = [
  { title: "Cosmopack Asia", date: "2023.11" },
  { title: "KSEA Ygnite Conference", date: "2017" },
  { title: "Boise State University CS Lab Tutor", date: "2018", detail: "Java 학습 지원 및 멘토링" },
];

export const builderthonAward = { title: "Builderthon 2026", date: "2026.01", detail: "AI 기반 미디어 분석 MVP 개발" };

export const certifications = [
  { title: "ADsP", date: "2025.09" },
  { title: "정보처리기사", date: "2024.09" },
  { title: "SQLD", date: "2023.12" },
];

export const academicEducation = [
  { title: "Boise State University", period: "2016.01 – 2018.12", detail: "B.S. in Computer Science · Graduated" },
  { title: "Santa Monica College", period: "2015.01 – 2015.12", detail: "Accounting 과정 · 편입" },
];

export const aiEducation = [
  {
    title: "LikeLion",
    period: "2025.09 – 2025.12",
    focus: "NLP",
    detail: "Transformer, BERT, GPT 기반 자연어 처리 학습과 AI 프로젝트 협업",
  },
  {
    title: "Korea IT Academy",
    period: "2025.03 – 2025.09",
    focus: "Python & Deep Learning",
    detail: "Python, CNN, RNN, TensorFlow 기반 학습",
  },
];

export const skills = {
  languages: { title: "Programming Languages", technologies: ["JavaScript", "TypeScript", "Python", "PHP", "Java"] },
  frontend: { title: "Frontend", technologies: ["Vue.js", "Nuxt.js", "React", "Next.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "jQuery"] },
  state: { title: "State Management", technologies: ["Vuex", "Pinia"] },
  backend: { title: "Backend & API", technologies: ["Node.js", "NestJS", "FastAPI", "Laravel", "REST API"] },
  database: { title: "Database", technologies: ["PostgreSQL", "MySQL", "Supabase", "Redis", "DynamoDB"] },
  ai: { title: "AI & Automation", technologies: ["OpenAI API", "LangChain", "n8n", "RAG", "Vector Search", "Hugging Face", "PyTorch"] },
  devops: { title: "DevOps & Collaboration", technologies: ["Git", "GitHub", "GitHub Actions", "Jenkins", "Docker", "AWS", "Jira"] },
};

export const experience = [
  {
    company: "Triup",
    period: "2026.01.21 – Present",
    employment: "Freelance",
    focus: "Full-Stack Development · AI Integration · SaaS",
    responsibilities: [
      "SEO·GEO 진단 및 개선 기능 개발",
    ],
  },
  {
    company: "Once Interactive",
    period: "2024.03.04 – 2025.04.30",
    employment: "Full-time",
    team: "개발팀 / 대리",
    focus: "Frontend Development · Performance · Technical SEO",
    responsibilities: [
      "JWT 인증과 권한별 접근 제어 구현",
    ],
  },
  {
    company: "CTK",
    period: "2022.11 – 2024.02",
    employment: "Full-time",
    focus: "B2B Platform · Frontend & API Integration",
    responsibilities: [
      "PHP Laravel 기능 개발과 API 연동, 상품 등록·글로벌 회원가입 및 CMS 콘텐츠·배너·회원 관리 개발",
    ],
  },
];

export const profile = {
  koreanName: "김아람",
  englishName: "Ahram Kim",
};

export const profileSummary = "프론트엔드 개발을 기반으로 백엔드와 AI 서비스까지 개발 영역을 확장해 온 개발자입니다. Vue.js와 Nuxt.js 기반의 SPA·SSR 서비스 개발 경험을 바탕으로 Next.js, NestJS, Python FastAPI를 활용한 풀스택 개발을 수행하고 있습니다.";

export const githubProfileUrl = "https://github.com/byahram";

export const projects = [
  {
    id: "janggun",
    title: "장군이",
    subtitle: "RAG 기반 한국사 학습 서비스",
    period: "2025.11 – 2025.12",
    techStack: ["RAG", "Vector Database", "vLLM", "LLM"],
    responsibilities: [
      { text: "교과서와 역사 사료를 활용한 이중 Retrieval 구조 구성" },
      { text: "검색 결과와 역사 인물 Persona를 결합한 응답 생성" },
      { text: "Vector Database 검색 처리와 vLLM 모델 추론 분리" },
    ],
  },
  {
    id: "mindlog",
    title: "MindLog",
    subtitle: "경량 감정 분석 API",
    period: "2025.12",
    techStack: ["KcELECTRA", "Multi-Task Learning", "CPU Inference"],
    responsibilities: [
      { text: "KcELECTRA 기반 Multi-Task Learning 모델 구성" },
      { text: "경량 추론과 감정 분석 정확도 사이의 균형 검토" },
      { text: "CPU 추론 환경을 고려한 모델 및 추론 최적화" },
    ],
  },
  {
    id: "gec",
    title: "GEC",
    subtitle: "T5 기반 문법 및 오타 교정 모델",
    period: "2025.10 – 2025.11",
    techStack: ["T5", "LoRA", "Oversampling"],
    responsibilities: [
      { text: "실제 오류 데이터 전처리 및 교정 예시 구성" },
      { text: "Oversampling을 통한 오류 유형별 데이터 보완" },
      { text: "T5 모델에 LoRA 기반 Parameter-Efficient Fine-Tuning 적용" },
    ],
  },
];
