import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SiteHeader } from "./site-header";
import { ThemeSync } from "./theme-toggle";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Ahram Kim | byahram", template: "%s | byahram" },
  description: "Ahram Kim, Frontend-Based Full-Stack Developer. Portfolio and resume.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <ThemeSync />
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
