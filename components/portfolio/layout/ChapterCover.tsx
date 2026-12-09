import type { PortfolioPageProps } from "@/types/portfolio";
import { CoverLayout } from "./CoverLayout";

interface ChapterCoverProps extends PortfolioPageProps {
  chapterNumber: number;
  title: string;
}

export function ChapterCover({ chapterNumber, title, ...page }: ChapterCoverProps) {
  return (
    <CoverLayout
      {...page}
      kind="chapter"
      title={title.replace(/ Projects$/, "\nProjects")}
      lead={<p className="chapter-number">{String(chapterNumber).padStart(2, "0")}.</p>}
    />
  );
}
