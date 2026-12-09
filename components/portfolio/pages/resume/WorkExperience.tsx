import { SectionTitle } from "@/components/portfolio/ui/SectionTitle";
import { TechStack } from "@/components/portfolio/ui/TechStack";
import { experience, orderResponsibilities } from "@/data/experience";
import type { ProfileVariant, ResolvedPortfolioPage } from "@/types/portfolio";
import { ResumePage } from "./ResumePage";

export function WorkExperience({ page, variant }: { page: ResolvedPortfolioPage; variant: ProfileVariant }) {
  return (
    <ResumePage page={page}>
      {experience.map(({ company, period, employment, team, focus, responsibilities, technologies }) => (
        <section key={company} className="resume-experience" data-company={company}>
          <div className="resume-work-grid">
            <div>
              <SectionTitle title={company} />
              <p className="metadata">{period.replace(/(\d{4}\.\d{2})\.\d{2}/g, "$1")}</p>
              <p className="metadata">{[employment, team].filter(Boolean).join(" · ")}</p>
              <p className="resume-work-focus">{focus}</p>
            </div>
            <div>
              <ul className="resume-bullets">
                {orderResponsibilities(responsibilities, variant.competencyIds).map(({ competency, description }) => (
                  <li key={description} data-work-competency={competency}>{description}</li>
                ))}
              </ul>
              <div className="resume-work-stack"><TechStack technologies={technologies} /></div>
            </div>
          </div>
        </section>
      ))}
    </ResumePage>
  );
}
