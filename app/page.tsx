import { lstatSync } from "node:fs";
import { join } from "node:path";
import { Inter } from "next/font/google";
import Link from "next/link";
import HomeNavigation from "@/components/home/HomeNavigation";
import { HomeExpertise } from "@/components/home/ResumeAndCareer";
// Restore this import when re-enabling the Career section.
// import { HomeCareer } from "@/components/home/ResumeAndCareer";
import pdfs from "../public-documents.json";
import "./main.css";

const inter = Inter({ subsets: ["latin"] });

function PublicPdfLink({ filename, label }: { filename: string; label: string }) {
  const file = lstatSync(join(process.cwd(), "public", "documents", filename), { throwIfNoEntry: false });
  if (!file?.isFile()) return null;

  return <a className="editorial-action editorial-action-primary" href={`/documents/${filename}`}>{label}<span aria-hidden="true">↗</span></a>;
}

export default function Home() {
  return (
    <div className={`one-page ${inter.className}`}>
      <HomeNavigation />
      <main>
        <section id="home" className="editorial-intro" aria-labelledby="intro-name">
          <h1 id="intro-name">Ahram Kim</h1>
          <p className="editorial-role">Software Engineer</p>
          <p className="editorial-focus">Frontend · Backend · AI</p>
          <p className="editorial-intro-copy" lang="ko">
            기업용 웹 화면과 API를 개발하고, 번역·검색을 위한 AI 워크플로를 서비스에 연결합니다.
          </p>
          <div className="editorial-actions">
            <PublicPdfLink filename={pdfs.resumeEn} label="English Resume PDF" />
            <Link className="editorial-action" href="/portfolio/">Portfolio Online <span aria-hidden="true">↗</span></Link>
            <a className="editorial-text-link" href="https://github.com/byahram">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <HomeExpertise />
        {/* Restore these sections and their navigation entries together.
          <HomeCareer />
          <section id="portfolio" className="editorial-section editorial-portfolio" aria-labelledby="portfolio-title">
            <div>
              <p className="editorial-meta">25 Pages · A4</p>
              <h2 id="portfolio-title" tabIndex={-1}>Full Portfolio</h2>
              <p lang="ko">대표 프로젝트와 경력 자료를 페이지별로 살펴볼 수 있습니다.</p>
            </div>
            <Link className="editorial-action" href="/portfolio/">Portfolio Online <span aria-hidden="true">↗</span></Link>
          </section>
        */}
      </main>
      <footer className="editorial-footer">
        <span>© Ahram Kim</span>
      </footer>
    </div>
  );
}
