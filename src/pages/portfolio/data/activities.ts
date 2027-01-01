import { personalProjects } from "./personal-projects";

const { gec, janggun, mindlog } = personalProjects;

export const aiProjects = [
  { title: janggun.title, focus: janggun.subtitle, detail: "교과서와 역사 사료 검색, 역사 인물 Persona 기반 응답" },
  { title: mindlog.title, focus: mindlog.subtitle, detail: "Multi-Task Learning 기반 NLP 모델, CPU 추론 및 모델 최적화" },
  { title: gec.title, focus: gec.subtitle, detail: "학습 데이터 개선, LoRA 기반 Fine-Tuning" },
];
