import type { Metadata } from "next";
import localFont from "next/font/local";
import { PageRenderer } from "@/components/portfolio/pages/PageRenderer";
import { portfolioPages } from "@/data/portfolio-pages";
import { DocumentViewer } from "@/components/document/document-viewer";
import "@/styles/tokens.css";
import "@/styles/portfolio.css";
import "@/styles/projects.css";

export const metadata: Metadata = { title: "Portfolio" };

const playfair = localFont({ src: "../fonts/playfair-display.ttf", variable: "--font-playfair-display", weight: "400 900" });
const noto = localFont({ src: "../fonts/noto-sans-kr.ttf", variable: "--font-noto-sans-kr", weight: "100 900", preload: false });

export default function PortfolioPage() {
  return (
    <DocumentViewer title="Portfolio" className={`${playfair.variable} ${noto.variable}`} total={portfolioPages.length}>
      {portfolioPages.map((definition) => <PageRenderer key={definition.id} definition={definition} />)}
    </DocumentViewer>
  );
}
