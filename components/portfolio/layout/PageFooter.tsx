import type { PortfolioPageProps } from "@/types/portfolio";

export function PageFooter({ pageNumber }: Pick<PortfolioPageProps, "pageNumber">) {
  return <footer className="page-footer">{String(pageNumber).padStart(2, "0")}</footer>;
}
