interface SectionTitleProps {
  title: string;
  description?: string;
}

export function SectionTitle({ title, description }: SectionTitleProps) {
  return (
    <header className="section-title">
      <h3>{title}</h3>
      {description && <p className="metadata">{description}</p>}
    </header>
  );
}
