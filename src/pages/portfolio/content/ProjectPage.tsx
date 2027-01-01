import { SectionTitle, TechStack, ImagePlaceholder, ProjectWorkflow } from "./elements";
import type { PortfolioProject } from "../types";

interface ProjectPageProps {
  project: PortfolioProject;
}

function ProjectMetadata({ project }: { project: PortfolioProject }) {
  const entries = [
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

export function ProjectPage({ project }: ProjectPageProps) {
  const caption = project.imageCaption;
  return (
    <div className="project-sections" data-project={project.id} data-project-view="case-study">
      <div className="project-intro">
        <ProjectMetadata project={project} />
        <section><SectionTitle title="Project Overview" /><p>{project.summary}</p></section>
      </div>
      {caption && <ImagePlaceholder aspectRatio="3 / 1" label="Service screenshot pending" caption={caption} />}
      {project.responsibilities.length > 0 && <Responsibilities project={project} />}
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
      {project.techStack?.length ? (
        <section><SectionTitle title="Tech Stack" /><TechStack technologies={project.techStack} /></section>
      ) : null}
    </div>
  );
}
