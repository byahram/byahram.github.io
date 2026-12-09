import type { ReactNode } from "react";
import { A4Page } from "@/components/portfolio/layout/A4Page";
import { PageHeader } from "@/components/portfolio/layout/PageHeader";
import type { ResolvedPortfolioPage } from "@/types/portfolio";

export function ResumePage({ page, children }: { page: ResolvedPortfolioPage; children: ReactNode }) {
  return (
    <A4Page
      pageId={page.definition.id}
      pageNumber={page.pageNumber}
      lang="ko"
      header={<PageHeader chapterLabel={page.chapterLabel ?? ""} title={page.definition.title} />}
    >
      {children}
    </A4Page>
  );
}
