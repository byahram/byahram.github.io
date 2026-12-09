import type { ReactNode } from "react";
import type { PortfolioPageProps } from "@/types/portfolio";
import { A4Page } from "./A4Page";

interface CoverLayoutProps extends PortfolioPageProps {
  title: string;
  kind: "main" | "chapter";
  lead: ReactNode;
  children?: ReactNode;
}

export function CoverLayout({ title, kind, lead, children, ...page }: CoverLayoutProps) {
  const Heading = kind === "main" ? "h1" : "h2";

  return (
    <A4Page {...page} variant="dark" showFooter={false}>
      <div className="document-cover" data-cover-kind={kind}>
        <div className="cover-lead">{lead}</div>
        <Heading className="cover-title">{title}</Heading>
        {children}
      </div>
    </A4Page>
  );
}
