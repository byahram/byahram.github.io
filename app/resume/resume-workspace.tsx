"use client";

import { useContext, useEffect, useId, useState } from "react";
import { DocumentSidebarContext, DocumentViewer } from "@/components/document/document-viewer";
import { ResumeExperiencePage, ResumeQualificationsPage } from "./resume-document";
import { resumePdfFilename, resumePageTitles, type EnglishResumePosition, type ResumeLanguage } from "./resume-language";

const languageKey = "byahram-resume-language";
const languages = [{ id: "ko", label: "Korean (KO)" }, { id: "en", label: "English (EN)" }] as const;

const positions = [
  { id: "software", label: "Frontend · Backend · AI" },
  { id: "ai", label: "AI · Data · Automation" },
] as const;

function ResumeSidebar({ language, onChange, position, onPositionChange }: {
  language: ResumeLanguage;
  onChange: (language: ResumeLanguage) => void;
  position: EnglishResumePosition;
  onPositionChange: (position: EnglishResumePosition) => void;
}) {
  const controls = useContext(DocumentSidebarContext);
  const radioName = useId();
  if (!controls) return null;

  return (
    <aside id={controls.panelId} className="pages-sidebar" aria-label="Resume settings">
      <fieldset className="resume-sidebar-options">
        <legend>Language</legend>
        {languages.map(({ id, label }) => (
          <label key={id} lang={id}>
            <input type="radio" name={radioName} checked={language === id} onChange={() => onChange(id)} />
            {label}
          </label>
        ))}
      </fieldset>
      {language === "en" && (
        <fieldset className="resume-sidebar-options">
          <legend>Focus</legend>
          {positions.map(({ id, label }) => (
            <label key={id}>
              <input type="radio" name={`${radioName}-position`} checked={position === id} onChange={() => onPositionChange(id)} />
              {label}
            </label>
          ))}
        </fieldset>
      )}
      <div className="pages-sidebar-list resume-sidebar-list">
        <h2 className="pages-group">Pages</h2>
        <ol>
          {resumePageTitles[language].map((title, index) => {
            const page = index + 1;
            const active = controls.current === page;
            return (
              <li key={page} className="pages-sidebar-row" data-active={active || undefined}>
                <button type="button" className="pages-sidebar-link" lang={language} aria-current={active ? "page" : undefined}
                  onClick={() => controls.goTo(page)}>
                  <span className="pages-sidebar-number">{String(page).padStart(2, "0")}</span>{title}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </aside>
  );
}

export const resumePages = [ResumeExperiencePage, ResumeQualificationsPage] as const;

export function ResumeWorkspace({ className }: { className: string }) {
  const [language, setLanguage] = useState<ResumeLanguage>("ko");
  const [position, setPosition] = useState<EnglishResumePosition>("software");

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        if (localStorage.getItem(languageKey) === "en") setLanguage("en");
      } catch {
        // Use Korean when storage is unavailable.
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function changeLanguage(next: ResumeLanguage) {
    setLanguage(next);
    try {
      localStorage.setItem(languageKey, next);
    } catch {
      // The current session can still change languages.
    }
  }

  return (
    <DocumentViewer title="Resume" className={className} total={resumePages.length} documentKey={language === "en" ? position : language} exportFilename={resumePdfFilename(language, position)}
      sidebar={<ResumeSidebar language={language} onChange={changeLanguage} position={position} onPositionChange={setPosition} />}>
      {resumePages.map((Page, index) => <Page key={index} pageNumber={index + 1} language={language} position={position} />)}
    </DocumentViewer>
  );
}
