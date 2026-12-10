"use client";

import { useEffect, useState } from "react";
import { DocumentViewer } from "@/components/document/document-viewer";
import { PageRenderer } from "@/components/portfolio/pages/PageRenderer";
import { portfolioPages } from "@/data/portfolio-pages";
import { PagesSidebar } from "./pages-sidebar";
import { canMoveItem, defaultConfiguration, getPortfolioOutput, itemsById, parseConfiguration, type Configuration } from "./workspace-items";

const storageKey = "byahram-portfolio-workspace-v2";
const registry = new Map(portfolioPages.map((page) => [page.id, page]));

function restoreConfiguration(): Configuration {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved === null
      ? parseConfiguration(null, JSON.parse(localStorage.getItem("byahram-portfolio-workspace-v1") ?? "null"))
      : parseConfiguration(JSON.parse(saved));
  } catch {
    return defaultConfiguration;
  }
}

export function PortfolioWorkspace({ className }: { className: string }) {
  const [configuration, setConfiguration] = useState<Configuration | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setConfiguration(restoreConfiguration()));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!configuration) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(configuration));
    } catch {
      // The current session can still edit the workspace.
    }
  }, [configuration]);

  const active = configuration ?? defaultConfiguration;
  const selected = new Set(active.selectedItemIds);
  const { pageIds: outputPageIds } = getPortfolioOutput(active);

  function select(ids: readonly string[], checked: boolean) {
    setConfiguration((previous) => {
      const current = previous ?? defaultConfiguration;
      const next = new Set(current.selectedItemIds);
      for (const id of ids) {
        if (checked) next.add(id);
        else next.delete(id);
      }
      return { ...current, selectedItemIds: [...next] };
    });
  }

  function move(id: string, target: string, after: boolean) {
    if (!canMoveItem(id, target)) return;
    setConfiguration((previous) => {
      const current = previous ?? defaultConfiguration;
      const order = current.orderedItemIds.filter((pageId) => pageId !== id);
      order.splice(order.indexOf(target) + Number(after), 0, id);
      return { ...current, orderedItemIds: order };
    });
  }

  return (
    <DocumentViewer
      title="Portfolio"
      exportFilename="Ahram-Kim-Portfolio.pdf"
      className={className}
      total={outputPageIds.length}
      pageIds={outputPageIds}
      sidebar={(
        <PagesSidebar
          items={active.orderedItemIds.map((id) => itemsById.get(id)!)}
          selected={selected}
          outputPageIds={outputPageIds}
          disabled={!configuration}
          onSelect={select}
          onMove={move}
          onReset={() => setConfiguration(defaultConfiguration)}
        />
      )}
    >
      {outputPageIds.map((id, index) => (
        <PageRenderer key={id} definition={registry.get(id)!} pageNumber={index + 1} />
      ))}
    </DocumentViewer>
  );
}
