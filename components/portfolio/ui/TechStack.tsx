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
