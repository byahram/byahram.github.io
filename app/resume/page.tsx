import type { Metadata } from "next";
import localFont from "next/font/local";
import { ResumeWorkspace } from "./resume-workspace";
import "./resume.css";

export const metadata: Metadata = { title: "Resume", robots: { index: false } };

const noto = localFont({ src: "../fonts/noto-sans-kr.ttf", variable: "--font-resume-korean", weight: "100 900", preload: false });

export default function ResumePage() {
  return <ResumeWorkspace className={noto.variable} />;
}
