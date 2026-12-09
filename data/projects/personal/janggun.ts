import type { PortfolioProject } from "../../../types/project";

export const janggun: PortfolioProject = {
  id: "janggun",
  title: "장군이",
  subtitle: "RAG 기반 한국사 학습 서비스",
  period: "2025.11 – 2025.12",
  projectType: "AI / LLM / RAG",
  summary: "역사 인물 Persona와 대화하며 한국사를 학습하는 AI 챗봇입니다. 교과서와 역사 사료를 검색하고 검색 근거를 응답에 활용합니다.",
  responsibilities: [
    { text: "교과서와 역사 사료를 활용한 이중 Retrieval 구조 구성" },
    { text: "검색 결과와 역사 인물 Persona를 결합한 응답 생성" },
    { text: "Vector Database 검색 처리와 vLLM 모델 추론 분리" },
  ],
  techStack: ["RAG", "Vector Database", "vLLM", "LLM"],
  architecture: {
    label: "RAG & Persona Workflow",
    note: "개념도 · 두 검색 단계와 추론의 기능 관계를 표현합니다. 검색 분기와 배포 구조는 추가 확인이 필요합니다.",
    steps: ["학습 질문", "이중 Retrieval", "검색 근거 + Persona", "vLLM 응답 생성"],
  },
  decisions: [
    { challenge: "역사적 사실 오류와 인물 Persona 일관성", solution: "교과서·사료의 검색 근거와 인물 Persona를 함께 응답에 반영했습니다." },
    { challenge: "검색과 모델 추론의 처리 성능", solution: "검색 처리와 vLLM 기반 추론을 분리했습니다." },
  ],
  verificationStatus: "needs-verification",
  review: ["이중 Retrieval 세부 구조", "평가 데이터셋·비교 모델·하드웨어·측정 조건", "공개 가능한 화면"],
};
