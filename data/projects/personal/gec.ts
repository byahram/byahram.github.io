import type { PortfolioProject } from "../../../types/project";

export const gec: PortfolioProject = {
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
  verificationStatus: "needs-verification",
  review: ["데이터셋 규모·학습 파라미터·평가 점수", "공개 가능한 실험 자료"],
};
