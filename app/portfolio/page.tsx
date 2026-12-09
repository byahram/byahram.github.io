import type { Metadata } from "next";
import localFont from "next/font/local";
import { PageRenderer } from "@/components/portfolio/pages/PageRenderer";
import { portfolioPages } from "@/data/portfolio-pages";
import { PortfolioViewer } from "./portfolio-viewer";
import "@/styles/tokens.css";
import "@/styles/portfolio.css";
import "@/styles/projects.css";
import "./viewer.css";

export const metadata: Metadata = { title: "Portfolio" };

const playfair = localFont({ src: "../fonts/playfair-display.ttf", variable: "--font-playfair-display", weight: "400 900" });
const noto = localFont({ src: "../fonts/noto-sans-kr.ttf", variable: "--font-noto-sans-kr", weight: "100 900", preload: false });

export default function PortfolioPage() {
  return (
    <PortfolioViewer className={`${playfair.variable} ${noto.variable}`} total={portfolioPages.length}>
      {portfolioPages.map((definition) => <PageRenderer key={definition.id} definition={definition} />)}
    </PortfolioViewer>
  );
}
