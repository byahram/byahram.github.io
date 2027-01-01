import { builderthonAward } from "../../resume/data";
import type { PortfolioProject } from "../types";

export const personalProjects = {
  janggun: {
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
    },
  mindlog: {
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
    },
  gec: {
    id: "gec",
    title: "GEC",
    subtitle: "T5 기반 문법 및 오타 교정 모델",
    period: "2025.10 – 2025.11",
    projectType: "NLP / Fine-Tuning",
    summary: "입력 문장의 문법과 오타를 교정하는 Grammatical Error Correction 모델을 학습했습니다. 실제 오류 데이터를 활용해 학습 데이터와 실제 입력의 차이를 줄이는 데 집중했습니다.",
    responsibilities: [
      { text: "실제 오류 데이터 전처리 및 교정 예시 구성" },
      { text: "Oversampling을 통한 오류 유형별 데이터 보완" },
      { text: "T5 모델에 LoRA 기반 Parameter-Efficient Fine-Tuning 적용" },
    ],
    techStack: ["T5", "LoRA", "Oversampling"],
    architecture: {
      label: "Training & Inference Workflow",
      note: "개념도 · 데이터 전처리부터 교정 추론까지의 단계입니다.",
      steps: ["실제 오류 데이터", "전처리 · Oversampling", "T5 · LoRA 학습", "문장 교정 추론"],
    },
    decisions: [
      { challenge: "실제 오류와 학습 데이터의 차이, 오류 유형별 불균형", solution: "실제 오류를 학습 데이터에 포함하고 Oversampling을 적용했습니다." },
      { challenge: "모델 학습 효율", solution: "T5에 LoRA를 적용해 학습 대상 파라미터 범위를 줄였습니다." },
    ],
    },
  builderthon: {
    id: "builderthon",
    title: builderthonAward.title,
    subtitle: "AI Hackathon",
    period: builderthonAward.date,
    projectType: "AI Hackathon",
    summary: "AI 해커톤에 참가해 미디어 분석 MVP를 개발했습니다.",
    responsibilities: [{ text: builderthonAward.detail }],
    imageCaption: "Builderthon 행사 및 프로젝트 자료",
    },
} satisfies Record<string, PortfolioProject>;
