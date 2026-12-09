import type { PortfolioProject } from "../../../types/project";

export const mindlog: PortfolioProject = {
  id: "mindlog",
  title: "MindLog",
  subtitle: "경량 감정 분석 API",
  period: "2025.12",
  projectType: "NLP / Model Optimization",
  summary: "LLM 호출에 의존하지 않고 KcELECTRA 기반의 경량 NLP 모델로 감정을 분석하는 API입니다. CPU 환경에서의 추론을 고려했습니다.",
  responsibilities: [
    { text: "KcELECTRA 기반 Multi-Task Learning 모델 구성" },
    { text: "경량 추론과 감정 분석 정확도 사이의 균형 검토" },
    { text: "CPU 추론 환경을 고려한 모델 및 추론 최적화" },
  ],
  techStack: ["KcELECTRA", "Multi-Task Learning", "CPU Inference"],
  architecture: {
    label: "Emotion Analysis Workflow",
    note: "개념도 · 모델의 기능 흐름입니다. 모바일이나 On-Device 배포를 의미하지 않습니다.",
    steps: ["텍스트 입력", "KcELECTRA 모델", "CPU 추론", "감정 분석 API 응답"],
  },
  decisions: [
    { challenge: "제한된 환경에서의 리소스 사용량과 추론 성능", solution: "경량 NLP 모델과 Multi-Task Learning을 사용하고 CPU 환경에 맞춰 추론을 최적화했습니다." },
  ],
  verificationStatus: "needs-verification",
  review: ["평가 데이터셋·정확도 정의·CPU 환경·비교 기준", "공개 가능한 실험 자료"],
};
