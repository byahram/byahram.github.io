import type { PortfolioWorkflow } from "../types";

interface SectionTitleProps {
  title: string;
}

export function SectionTitle({ title }: SectionTitleProps) {
  return (
    <header className="section-title">
      <h3>{title}</h3>
    </header>
  );
}

export function TechStack({ technologies, separators = false }: {
  technologies: readonly string[];
  separators?: boolean;
}) {
  return (
    <ul className="tech-stack" role="list">
      {technologies.map((technology, index) => (
        <li key={technology}>
          {technology}
          {separators && index < technologies.length - 1 && <span className="tech-stack-separator" aria-hidden="true">{" · "}</span>}
        </li>
      ))}
    </ul>
  );
}

interface ImagePlaceholderProps {
  aspectRatio: string;
  label: string;
  caption?: string;
}

export function ImagePlaceholder({ aspectRatio, label, caption }: ImagePlaceholderProps) {
  return (
    <figure>
      <div className="image-placeholder" style={{ aspectRatio }}>{label}</div>
      {caption && <figcaption className="image-caption">{caption}</figcaption>}
    </figure>
  );
}

export function ProjectWorkflow({ workflow }: { workflow: PortfolioWorkflow }) {
  return (
    <figure>
      <SectionTitle title={workflow.label} />
      <ol className="project-workflow">
        {workflow.steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
      <figcaption className="image-caption">{workflow.note}</figcaption>
    </figure>
  );
}
