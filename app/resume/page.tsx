import type { Metadata } from "next";
import localFont from "next/font/local";
import { DocumentViewer } from "@/components/document/document-viewer";
import { ResumeExperiencePage, ResumeQualificationsPage } from "./resume-document";
import "./resume.css";

export const metadata: Metadata = { title: "Resume" };

const noto = localFont({ src: "../fonts/noto-sans-kr.ttf", variable: "--font-resume-korean", weight: "100 900", preload: false });
const pages = [ResumeExperiencePage, ResumeQualificationsPage];

export default function ResumePage() {
  return (
    <DocumentViewer title="Resume" total={pages.length} className={noto.variable}>
      {pages.map((Page, index) => <Page key={index} pageNumber={index + 1} />)}
    </DocumentViewer>
  );
}
