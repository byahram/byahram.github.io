"use client";

import Link from "next/link";
import { ThemeToggle } from "@/app/theme-toggle";
import { DocumentExport } from "./document-export";
import "./viewer.css";
import "./print.css";
import "./workspace.css";
import { createContext, useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const paperWidth = 210 * 96 / 25.4;
const paperHeight = 297 * 96 / 25.4;
const mobileQuery = "(max-width: 600px), (hover: none) and (pointer: coarse)";
const minZoom = .25;
const maxZoom = 2;

export const DocumentSidebarContext = createContext<{
  current: number;
  goTo: (page: number) => void;
  panelId: string;
} | null>(null);

function ToolbarInput({ label, value, decimal = false, disabled = false, onApply }: {
  label: string;
  value: string;
  decimal?: boolean;
  disabled?: boolean;
  onApply: (value: string) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <input
      className="portfolio-input"
      aria-label={label}
      title={label}
      disabled={disabled}
      inputMode={decimal ? "decimal" : "numeric"}
      value={draft ?? value}
      onFocus={(event) => event.currentTarget.select()}
      onChange={(event) => setDraft(event.currentTarget.value)}
      onBlur={() => setDraft(null)}
      onKeyDown={(event) => {
        if (event.key === "Enter" && !event.nativeEvent.isComposing) {
          event.preventDefault();
          if (draft !== null) onApply(draft.trim());
          setDraft(null);
          event.currentTarget.select();
        }
        if (event.key === "Escape") setDraft(null);
      }}
    />
  );
}

export function DocumentViewer({ children, className, title, total, pageIds, sidebar, documentKey, exportFilename }: {
  children: ReactNode;
  className?: string;
  title: string;
  total: number;
  pageIds?: readonly string[];
  sidebar?: ReactNode;
  documentKey?: string;
  exportFilename: string;
}) {
  const sidebarId = useId();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const viewport = useRef<HTMLDivElement>(null);
  const toolbar = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ mobile: false, width: paperWidth, height: paperHeight });
  const [zoom, setZoom] = useState<number | "width" | "height">(1);
  const requestedScroll = useRef<number | null>(null);
  const [current, setCurrent] = useState(1);
  const fitWidth = dimensions.width / paperWidth;
  const scale = dimensions.mobile || zoom === "width" ? fitWidth :
    zoom === "height" ? Math.min(fitWidth, dimensions.height / paperHeight) : zoom;
  const previousLayout = useRef({ scale, pageIds, documentKey });
  const fitLabel = zoom === "width" ? "Fit width active. Switch to fit height" :
    zoom === "height" ? "Fit height active. Switch to fit width" : "Fit width";

  useEffect(() => {
    const container = viewport.current;
    const controls = toolbar.current;
    if (!container || !controls) return;
    const mobile = matchMedia(mobileQuery);
    function measure() {
      if (!container || !controls || matchMedia("print").matches) return;
      const { paddingLeft, paddingRight, paddingTop, paddingBottom } = getComputedStyle(container);
      setDimensions({
        mobile: mobile.matches,
        width: Math.max(1, container.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight)),
        height: Math.max(1, window.innerHeight - controls.offsetHeight - parseFloat(paddingTop) - parseFloat(paddingBottom)),
      });
    }
    const resize = new ResizeObserver(measure);
    resize.observe(container);
    resize.observe(controls);
    window.addEventListener("resize", measure);
    mobile.addEventListener("change", measure);
    measure();
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", measure);
      mobile.removeEventListener("change", measure);
    };
  }, []);

  useEffect(() => {
    const container = viewport.current;
    if (!container) return;
    let frame = 0;
    function update() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (requestedScroll.current !== null && Math.abs(window.scrollY - requestedScroll.current) < 1) return;
        requestedScroll.current = null;
        const top = toolbar.current?.getBoundingClientRect().bottom ?? 0;
        const bottom = window.innerHeight;
        let mostVisible = 0;
        let page = 1;
        for (const paper of container!.querySelectorAll<HTMLElement>("[data-page-number]")) {
          const box = paper.getBoundingClientRect();
          const visible = Math.min(box.bottom, bottom) - Math.max(box.top, top);
          if (visible > mostVisible) {
            mostVisible = visible;
            page = Number(paper.dataset.pageNumber);
          }
        }
        if (mostVisible > 0) setCurrent(page);
      });
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [scale]);

  const goTo = useCallback((page: number) => {
    const container = viewport.current;
    const target = container?.querySelector(`[data-page-number="${page}"]`);
    if (!container || !target) return;
    const inset = (toolbar.current?.offsetHeight ?? 0) + parseFloat(getComputedStyle(container).paddingTop);
    window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - inset });
    requestedScroll.current = window.scrollY;
    setCurrent(page);
  }, []);

  useLayoutEffect(() => {
    const previous = previousLayout.current;
    previousLayout.current = { scale, pageIds, documentKey };
    if (previous.documentKey !== documentKey) {
      goTo(1);
      return;
    }
    const reordered = previous.pageIds?.length !== pageIds?.length ||
      previous.pageIds?.some((id, index) => id !== pageIds?.[index]);
    if (previous.scale === scale && !reordered) return;
    if (!total) {
      requestedScroll.current = null;
      return;
    }
    const previousId = previous.pageIds?.[current - 1];
    const position = previousId && pageIds ? pageIds.indexOf(previousId) + 1 : 0;
    goTo(position || Math.min(current, total));
  }, [current, documentKey, goTo, pageIds, scale, total]);

  function applyPage(value: string) {
    const page = Number(value);
    if (/^\d+$/.test(value) && page >= 1 && page <= total) goTo(page);
  }

  function applyZoom(value: string) {
    if (!/^\d+(?:[.,]\d+)?\s*%?$/.test(value)) return;
    const next = Number(value.replace("%", "").replace(",", ".")) / 100;
    if (next >= minZoom && next <= maxZoom) setZoom(next);
  }

  function stepZoom(delta: number) {
    setZoom(Math.min(maxZoom, Math.max(minZoom, scale + delta)));
  }

  return (
    <main className={className ? `portfolio-viewer ${className}` : "portfolio-viewer"} aria-label={`${title} viewer`}>
      <div className="portfolio-toolbar" ref={toolbar}>
        <div className="portfolio-toolbar-home">
          <Link className="header-icon" href="/" aria-label="Home" title="Home">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <path d="M9 21v-7h6v7" />
            </svg>
          </Link>
          {sidebar && (
            <button className="header-icon document-sidebar-toggle" type="button" aria-expanded={sidebarOpen}
              aria-controls={sidebarOpen ? sidebarId : undefined} aria-label="Toggle pages sidebar" title="Toggle pages sidebar"
              onClick={() => setSidebarOpen((open) => !open)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" /><path d="M9 5v14" />
              </svg>
            </button>
          )}
          <span className="portfolio-toolbar-title">{title}</span>
        </div>
        <div className="portfolio-toolbar-controls">
          <div className="portfolio-controls" role="group" aria-label="Page navigation">
            <ToolbarInput label="Current page" value={String(Math.min(current, total))} disabled={!total} onApply={applyPage} />
            <span>/ {total}</span>
          </div>
          <span className="portfolio-toolbar-divider" aria-hidden="true" />
          <div className="portfolio-controls portfolio-zoom" role="group" aria-label="Zoom controls">
            <button className="header-icon" type="button" aria-label="Zoom out" title="Zoom out" disabled={scale <= minZoom} onClick={() => stepZoom(-.1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg>
            </button>
            <ToolbarInput label="Zoom percentage" value={`${Math.round(scale * 100)}%`} decimal onApply={applyZoom} />
            <button className="header-icon" type="button" aria-label="Zoom in" title="Zoom in" disabled={scale >= maxZoom} onClick={() => stepZoom(.1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14" /></svg>
            </button>
          </div>
          <span className="portfolio-toolbar-divider" aria-hidden="true" />
          <button className="header-icon portfolio-fit-icon" type="button" aria-label={fitLabel} title={fitLabel} onClick={() => setZoom(zoom === "width" ? "height" : "width")}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {zoom === "width" ? <path d="M5 3h14M5 21h14m-7-15v12m-3-9 3-3 3 3m-6 6 3 3 3-3" /> :
                <path d="M3 5v14m18-14v14M6 12h12m-9-3-3 3 3 3m6-6 3 3-3 3" />}
            </svg>
          </button>
        </div>
        <div className="portfolio-toolbar-actions">
          <DocumentExport filename={exportFilename} total={total} current={Math.min(current, total)} viewport={viewport} />
          <ThemeToggle />
        </div>
      </div>
      <div className={sidebar ? "document-workspace" : undefined}>
        {sidebarOpen && sidebar && (
          <DocumentSidebarContext.Provider value={{ current: Math.min(current, total), goTo, panelId: sidebarId }}>
            {sidebar}
          </DocumentSidebarContext.Provider>
        )}
        <div className="portfolio-scroll" ref={viewport} data-export-filename={exportFilename} tabIndex={0} role="region" aria-label={`A4 ${title.toLowerCase()} pages`}>
          {total ? (
            <div className="portfolio-sheets" style={{ "--portfolio-scale": scale } as CSSProperties}>{children}</div>
          ) : <p className="document-empty" role="status">No pages selected. Use the Pages sidebar on desktop to select pages.</p>}
        </div>
      </div>
    </main>
  );
}
