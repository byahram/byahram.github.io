import { A4Page } from "@/components/portfolio/layout/A4Page";
import { PageHeader } from "@/components/portfolio/layout/PageHeader";
import { SectionTitle } from "@/components/portfolio/ui/SectionTitle";
import { aiDataCompetitions } from "@/data/projects/personal/ai-data-competitions";
import type { ResolvedPortfolioPage } from "@/types/portfolio";

export function CompetitionsPage({ page }: { page: ResolvedPortfolioPage }) {
  return (
    <A4Page
      pageId={page.definition.id}
      pageNumber={page.pageNumber}
      lang="ko"
      header={<PageHeader chapterLabel={page.chapterLabel ?? ""} title={page.definition.title} />}
    >
      <div className="project-sections">
        {aiDataCompetitions.map((entry) => {
          const details = [
            { name: "Organizer", value: entry.organizer },
            { name: "Period", value: entry.date },
            { name: "Project", value: entry.projectName },
            { name: "Project Overview", value: entry.projectOverview ?? entry.detail },
            { name: "My Contribution", value: entry.contribution },
            { name: "Technical Approach", value: entry.technicalApproach },
            { name: "Result", value: entry.result },
          ].filter(({ value }) => value);

          return (
            <section key={entry.title} className="document-card">
              <SectionTitle title={entry.title} />
              <p>참가</p>
              {entry.verify.includes("공식 공모전 명칭") && <p className="metadata">공식 명칭 확인 필요</p>}
              {details.length > 0 && (
                <dl className="project-entries">
                  {details.map(({ name, value }) => (
                    <div key={name}><dt className="metadata">{name}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
              )}
            </section>
          );
        })}
      </div>
    </A4Page>
  );
}
