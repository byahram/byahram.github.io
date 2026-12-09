import { builderthonAward as event } from "../../awards";
import type { PortfolioProject } from "../../../types/project";

export const builderthon: PortfolioProject = {
  id: "builderthon",
  title: event.title,
  subtitle: "AI Hackathon",
  period: event.date,
  projectType: "AI Hackathon",
  summary: "AI 해커톤에 참가해 미디어 분석 MVP를 개발했습니다.",
  responsibilities: [{ text: event.detail }],
  images: [{ alt: "Builderthon 행사 또는 미디어 분석 MVP 화면", caption: "Builderthon 행사 및 프로젝트 자료" }],
  verificationStatus: "needs-verification",
  review: [...event.verify, "행사 공식 명칭·주최 기관·팀 구성·개인 기여·프로젝트명·기술 스택", "공개 가능한 행사 또는 프로젝트 이미지"],
};
