import { SectionTitle } from "@/components/portfolio/ui/SectionTitle";
import { TechStack } from "@/components/portfolio/ui/TechStack";
import { competencies } from "@/data/competencies";
import { skills } from "@/data/skills";
import type { ProfileVariant, ResolvedPortfolioPage } from "@/types/portfolio";
import { ResumePage } from "./ResumePage";

export function CoreCompetencies({ page, variant }: { page: ResolvedPortfolioPage; variant: ProfileVariant }) {
  return (
    <ResumePage page={page}>
      <div className="resume-sections">
        <div className="resume-two-columns">
          {variant.competencyIds.map((id, index) => {
            const { title, details } = competencies[id];
            return (
              <section key={id} className="document-card" data-competency={id}>
                <div className="competency-heading">
                  <p className="metadata competency-number">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="resume-item-title">{title}</h3>
                </div>
                <ul className="resume-bullets">{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              </section>
            );
          })}
        </div>
        <section>
          <SectionTitle title="Technical Skills" />
          <div>
            {variant.skillCategoryIds.map((id) => {
              const { title, technologies } = skills[id];
              return (
                <div key={id} className="resume-row skill-row" data-skill-category={id}>
                  <h4 className="resume-item-title">{id === "languages" ? "Languages" : title}</h4>
                  <TechStack technologies={technologies} separators />
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </ResumePage>
  );
}
