"use client";

import { useEffect, useId, useRef, useState } from "react";

type ExportScope = "configured" | "current";

function getSheets(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>(".portfolio-sheets > .a4-page"));
}

async function loadPrintAssets(sheets: readonly HTMLElement[]) {
  const images = sheets.flatMap((sheet) => Array.from(sheet.querySelectorAll("img")));
  const lazy = images.filter((image) => image.loading === "lazy");
  for (const image of lazy) image.loading = "eager";
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      Promise.all([document.fonts.ready, ...images.map((image) => image.decode())]),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("Print assets did not load.")), 8000);
      }),
    ]);
  } finally {
    clearTimeout(timer);
    for (const image of lazy) image.loading = "lazy";
  }
}

export function DocumentExport({ filename, total, current, viewport }: {
  filename: string;
  total: number;
  current: number;
  viewport: { readonly current: HTMLDivElement | null };
}) {
  const menuId = useId();
  const menu = useRef<HTMLDivElement>(null);
  const printCleanup = useRef<(() => void) | null>(null);
  const mounted = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      printCleanup.current?.();
    };
  }, []);

  async function print(scope: ExportScope) {
    const container = viewport.current;
    if (!container || !total || busy) return;
    menu.current?.hidePopover();
    if (typeof window.print !== "function") {
      setError("This browser cannot print PDFs from the workspace. Open it in a browser with printing support.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const sheets = getSheets(container);
      const output = scope === "current" ? sheets.filter((sheet) => Number(sheet.dataset.pageNumber) === current) : sheets;
      if (sheets.length !== total || !output.length) throw new Error("No printable pages.");
      await loadPrintAssets(output);
      if (!mounted.current) return;
      const latest = getSheets(container);
      if (container.dataset.exportFilename !== filename || latest.length !== sheets.length || latest.some((sheet, index) => sheet !== sheets[index])) {
        throw new Error("The document changed while preparing to print.");
      }

      const excluded = sheets.filter((sheet) => !output.includes(sheet));
      const previousTitle = document.title;
      const onBeforePrint = () => clearTimeout(dialogTimer);
      const restore = () => {
        clearTimeout(dialogTimer);
        window.removeEventListener("beforeprint", onBeforePrint);
        for (const sheet of excluded) delete sheet.dataset.printExcluded;
        document.title = previousTitle;
        window.removeEventListener("afterprint", restore);
        printCleanup.current = null;
        if (mounted.current) setBusy(false);
      };
      for (const sheet of excluded) sheet.dataset.printExcluded = "";
      document.title = filename.replace(/\.pdf$/i, "");
      printCleanup.current = restore;
      window.addEventListener("beforeprint", onBeforePrint, { once: true });
      window.addEventListener("afterprint", restore, { once: true });
      const dialogTimer = setTimeout(() => {
        restore();
        setError("If the print dialog did not open, try another browser with printing support.");
      }, 2000);
      window.print();
    } catch {
      printCleanup.current?.();
      if (mounted.current) {
        setError("Could not prepare the document for printing. Try again.");
        setBusy(false);
      }
    }
  }

  return (
    <div className="document-export">
      <button className="header-icon" type="button" popoverTarget={menuId} disabled={!total || busy}
        aria-label="Download PDF" title="Download PDF"
        onClick={() => {
          setError("");
          if (typeof menu.current?.showPopover !== "function") {
            setError("PDF options are unavailable in this browser. Open the workspace in a browser with printing support.");
          }
        }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12m-5-5 5 5 5-5M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" />
        </svg>
      </button>
      <div ref={menu} id={menuId} className="document-export-options" popover="auto" aria-label="PDF export options">
        <button type="button" onClick={() => void print("configured")}>Configured Pages</button>
        <button type="button" onClick={() => void print("current")}>Current Page</button>
        <p className="document-export-help">Your browser opens the print dialog. If it does not open, try another browser with printing support.</p>
      </div>
      {error && <p className="document-export-error" role="alert">{error}</p>}
    </div>
  );
}
