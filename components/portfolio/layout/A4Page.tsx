import type { ReactNode } from "react";
import type { PortfolioPageProps } from "@/types/portfolio";
import { PageFooter } from "./PageFooter";

interface A4PageProps extends PortfolioPageProps {
  children: ReactNode;
  lang?: string;
  variant?: "light" | "dark";
  header?: ReactNode;
  showFooter?: boolean;
}

export function A4Page({
  pageId,
  pageNumber,
  children,
  lang,
  variant = "light",
  header,
  showFooter = true,
}: A4PageProps) {
  return (
    <article
      className="a4-page"
      lang={lang}
      data-page-id={pageId}
      data-page-number={pageNumber}
      data-variant={variant}
    >
      {header}
      <div className="a4-content">{children}</div>
      {showFooter && <PageFooter pageNumber={pageNumber} />}
    </article>
  );
}
