interface PageHeaderProps {
  chapterLabel: string;
  title: string;
  subtitle?: string;
}

export function PageHeader({ chapterLabel, title, subtitle }: PageHeaderProps) {
  return (
    <header className="page-header">
      <div className="page-header-meta">
        <p className="chapter-label">{chapterLabel}</p>
      </div>
      <h2>{title}</h2>
      {subtitle && <p className="metadata">{subtitle}</p>}
    </header>
  );
}
