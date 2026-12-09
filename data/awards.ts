export interface Competition {
  title: string;
  kind: "award" | "participation";
  date?: string;
  organizer?: string;
  projectName?: string;
  projectOverview?: string;
  contribution?: string;
  technicalApproach?: string;
  result?: string;
  detail?: string;
  awardName?: string;
  verify: readonly string[];
}

export const builderthonAward = { title: "Builderthon 2026", kind: "award", date: "2026.01", detail: "AI 기반 미디어 분석 MVP 개발", verify: ["공식 수상 명칭"] } satisfies Competition;

export const competitions: readonly Competition[] = [
  builderthonAward,
  { title: "제4회 문화관광 AI·데이터 관련 공모전", kind: "participation", verify: ["공식 공모전 명칭", "참가 시기"] },
  { title: "2026 관광데이터 관련 공모전", kind: "participation", verify: ["공식 공모전 명칭", "참가 시기"] },
];
