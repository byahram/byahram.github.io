import { SectionTitle } from "./elements";
import { competitions } from "../data/awards";

const aiDataCompetitions = competitions.filter(({ kind }) => kind === "participation");

export function CompetitionsPage() {
  return (
    <div className="project-sections">
      {aiDataCompetitions.map(({ title }) => (
        <section key={title} className="document-card">
          <SectionTitle title={title} />
          <p>참가</p>
          <p className="metadata">공식 명칭 확인 필요</p>
        </section>
      ))}
    </div>
  );
}
