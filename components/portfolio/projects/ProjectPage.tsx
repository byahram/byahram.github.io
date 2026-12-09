import { A4Page } from "@/components/portfolio/layout/A4Page";
import { PageHeader } from "@/components/portfolio/layout/PageHeader";
import { SectionTitle } from "@/components/portfolio/ui/SectionTitle";
import { TechStack } from "@/components/portfolio/ui/TechStack";
import type { PortfolioProject } from "@/types/project";
import type { ResolvedPortfolioPage } from "@/types/portfolio";
import { ProjectImage } from "./ProjectImage";
import { ProjectWorkflow } from "./ProjectWorkflow";

interface ProjectPageProps {
  page: ResolvedPortfolioPage;
  project: PortfolioProject;
  view: "case-study";
}

function ProjectMetadata({ project }: { project: PortfolioProject }) {
  const entries = [
    { label: "Company", value: project.company },
    { label: "Role", value: project.role },
    { label: "Period", value: project.period },
    { label: "Project Type", value: project.projectType },
  ];
  return (
    <dl className="project-metadata">
      {entries.filter(({ value }) => value).map(({ label, value }) => (
        <div key={label}><dt className="metadata">{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
}

function Responsibilities({ project }: { project: PortfolioProject }) {
  const { responsibilities } = project;
  return (
    <section>
      <SectionTitle title="Key Responsibilities" />
      <ul className="resume-bullets">{responsibilities.map(({ text }) => <li key={text}>{text}</li>)}</ul>
    </section>
  );
}

export function ProjectPage({ page, project, view }: ProjectPageProps) {
  const asset = project.images?.[0];
  const subtitle = project.subtitle;
  return (
    <A4Page
      pageId={page.definition.id}
      pageNumber={page.pageNumber}
      lang="ko"
      header={<PageHeader chapterLabel={page.chapterLabel ?? ""} title={project.title} subtitle={subtitle} />}
    >
      <div className="project-sections" data-project={project.id} data-project-view={view}>
        <div className="project-intro">
          <ProjectMetadata project={project} />
          <section><SectionTitle title="Project Overview" /><p>{project.summary}</p></section>
        </div>
        {asset && <ProjectImage key={asset.src ?? asset.alt} asset={asset} />}
        {project.responsibilities.length > 0 && <Responsibilities project={project} />}
        {project.award && (
          <section className="document-card document-card-award">
            <SectionTitle title="Award" />
            <p>{project.award}</p>
          </section>
        )}
        {project.architecture && <ProjectWorkflow workflow={project.architecture} />}
        {project.decisions?.length ? (
          <section>
            <SectionTitle title="Challenges & Solutions" />
            <div className="project-entries">
              {project.decisions.map(({ challenge, solution }) => (
                <div key={challenge} className="project-decision">
                  <p className="resume-item-title">{challenge}</p><p>{solution}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}
        {project.outcomes?.length ? <section><SectionTitle title="Results & Impact" />{project.outcomes.map((item) => <p key={item}>{item}</p>)}</section> : null}
        {project.techStack?.length ? (
          <section><SectionTitle title="Tech Stack" /><TechStack technologies={project.techStack} /></section>
        ) : null}
      </div>
    </A4Page>
  );
}
