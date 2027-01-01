import { builderthonAward } from "../../resume/data";

interface Competition {
  title: string;
  kind: "award" | "participation";
  date?: string;
  detail?: string;
}

export const competitions: readonly Competition[] = [
  { ...builderthonAward, kind: "award" },
  { title: "제4회 문화관광 AI·데이터 관련 공모전", kind: "participation" },
  { title: "2026 관광데이터 관련 공모전", kind: "participation" },
];
