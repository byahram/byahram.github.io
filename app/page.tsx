import { lstatSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import pdfs from "../public-documents.json";
import "./main.css";

const workspaces = [
  { title: "Portfolio", href: "/portfolio", icon: "folder" },
  { title: "Resume", href: "/resume", icon: "paper" },
] as const;

function PdfLink({ filename, label, className, children }: {
  filename: string;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const file = lstatSync(join(process.cwd(), "public", "documents", filename), { throwIfNoEntry: false });
  if (!file?.isFile()) {
    return <button className={className} type="button" disabled aria-label={`${label} – PDF not available yet`}
      title="PDF not available yet">{children}</button>;
  }
  return <a className={className} href={`/documents/${filename}`} aria-label={label}>{children}</a>;
}

export default function Home() {
  const publicBuild = process.env.BYAHRAM_PUBLIC_BUILD === "1";

  return (
    <main className="landing-page site-container max-w-5xl">
      {publicBuild ? (
        <div className="landing-documents" aria-label="Documents">
          <PdfLink filename={pdfs.portfolio} label="Portfolio PDF" className="landing-document">
            <span className="landing-icon landing-icon-folder" aria-hidden="true" />
            Portfolio
          </PdfLink>
          <div className="landing-document landing-resume" role="group" aria-label="Resume">
            <span className="landing-icon landing-icon-paper" aria-hidden="true" />
            <span>Resume</span>
            <PdfLink filename={pdfs.resumeKo} label="Resume PDF (Korean)" className="landing-language">KO</PdfLink>
            <PdfLink filename={pdfs.resumeEn} label="Resume PDF (English)" className="landing-language">EN</PdfLink>
          </div>
        </div>
      ) : (
        <nav className="landing-documents" aria-label="Local workspaces">
          {workspaces.map(({ title, href, icon }) => (
            <Link className="landing-document" key={href} href={href}>
              <span className={`landing-icon landing-icon-${icon}`} aria-hidden="true" />
              {title}
            </Link>
          ))}
        </nav>
      )}
    </main>
  );
}
