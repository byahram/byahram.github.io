import type { Metadata } from "next";
import localFont from "next/font/local";
import { PortfolioWorkspace } from "./portfolio-workspace";
import "@/styles/tokens.css";
import "@/styles/portfolio.css";
import "@/styles/projects.css";

export const metadata: Metadata = { title: "Portfolio", robots: { index: false } };

const playfair = localFont({ src: "../fonts/playfair-display.ttf", variable: "--font-playfair-display", weight: "400 900" });
const noto = localFont({ src: "../fonts/noto-sans-kr.ttf", variable: "--font-noto-sans-kr", weight: "100 900", preload: false });

export default function PortfolioPage() {
  return <PortfolioWorkspace className={`${playfair.variable} ${noto.variable}`} />;
}
