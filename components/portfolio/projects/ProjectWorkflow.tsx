import { SectionTitle } from "@/components/portfolio/ui/SectionTitle";
import type { ProjectWorkflow as Workflow } from "@/types/project";

export function ProjectWorkflow({ workflow }: { workflow: Workflow }) {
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
