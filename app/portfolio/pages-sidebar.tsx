"use client";

import { useContext, useState } from "react";
import { DocumentSidebarContext } from "@/components/document/document-viewer";
import type { MasterPageId } from "@/data/portfolio-pages";
import { canMoveItem, type WorkspaceItem } from "./workspace-items";

const sectionNames: Record<WorkspaceItem["section"], string> = {
  cover: "Cover", resume: "Resume", career: "Career Projects", personal: "Personal Projects", closing: "Closing",
};

type Props = {
  items: readonly WorkspaceItem[];
  selected: ReadonlySet<string>;
  outputPageIds: readonly MasterPageId[];
  disabled: boolean;
  onSelect: (ids: readonly string[], checked: boolean) => void;
  onMove: (id: string, target: string, after: boolean) => void;
  onReset: () => void;
};

export function PagesSidebar({ items, selected, outputPageIds, disabled, onSelect, onMove, onReset }: Props) {
  const controls = useContext(DocumentSidebarContext);
  const [dragged, setDragged] = useState<string | null>(null);
  const [destination, setDestination] = useState<{ id: string; after: boolean } | null>(null);
  if (!controls) return null;

  return (
    <aside id={controls.panelId} className="pages-sidebar" aria-label="Pages">
      <div className="pages-sidebar-header">
        <div className="pages-sidebar-summary">
          <h2>Pages</h2>
          <span role="status">{outputPageIds.length} / {items.reduce((count, item) => count + item.pageIds.length, 0)} pages</span>
        </div>
        <div className="pages-sidebar-actions">
          <button type="button" disabled={disabled || selected.size === items.length} onClick={() => onSelect(items.map(({ id }) => id), true)}>Select all</button>
          <button type="button" disabled={disabled || selected.size === 0} onClick={() => onSelect(items.map(({ id }) => id), false)}>Clear all</button>
          <button type="button" disabled={disabled} onClick={onReset}>Reset</button>
        </div>
      </div>
      <div className="pages-sidebar-list">
        {Object.entries(sectionNames).map(([section, label]) => {
          const members = items.filter((item) => item.section === section);
          const ids = members.map(({ id }) => id);
          const count = ids.filter((id) => selected.has(id)).length;
          return (
            <section key={section} aria-label={label}>
              <label className="pages-group">
                <input
                  type="checkbox"
                  checked={count === ids.length}
                  ref={(input) => { if (input) input.indeterminate = count > 0 && count < ids.length; }}
                  disabled={disabled}
                  onChange={(event) => onSelect(ids, event.currentTarget.checked)}
                  aria-label={`Select group: ${label}`}
                />
                {label}
              </label>
              <ol>
                {members.map(({ id, title, pageIds, movable }) => {
                  const number = outputPageIds.indexOf(pageIds[0]) + 1;
                  const active = number > 0 && controls.current >= number && controls.current < number + pageIds.length;
                  return (
                    <li
                      key={id}
                      className="pages-sidebar-row"
                      data-active={active || undefined}
                      data-drop={destination?.id === id ? (destination.after ? "after" : "before") : undefined}
                      data-item-row={id}
                      onDragOver={(event) => {
                        if (!dragged || !canMoveItem(dragged, id)) return;
                        event.preventDefault();
                        event.dataTransfer.dropEffect = "move";
                        const box = event.currentTarget.getBoundingClientRect();
                        setDestination({ id, after: event.clientY >= box.top + box.height / 2 });
                      }}
                      onDrop={(event) => {
                        if (!dragged || !canMoveItem(dragged, id)) return;
                        event.preventDefault();
                        const box = event.currentTarget.getBoundingClientRect();
                        onMove(dragged, id, event.clientY >= box.top + box.height / 2);
                        setDragged(null);
                        setDestination(null);
                      }}
                    >
                      <input type="checkbox" checked={selected.has(id)} disabled={disabled}
                        aria-label={`Select item: ${title}`}
                        onChange={(event) => onSelect([id], event.currentTarget.checked)} />
                      <button className="pages-sidebar-link" type="button" disabled={!number} aria-current={active ? "page" : undefined}
                        onClick={() => controls.goTo(number)}>
                        <span className="pages-sidebar-number">{number || "–"}</span>
                        <span className="pages-sidebar-item-title">{title}</span>
                        <span className="pages-sidebar-count" aria-label={`${pageIds.length} pages`}>{pageIds.length}p</span>
                      </button>
                      {movable && <button className="pages-drag" type="button" draggable={!disabled} disabled={disabled}
                        aria-label={`Reorder ${title} with Up or Down arrow`}
                        title="Drag or use Up and Down arrows"
                        onDragStart={(event) => {
                          event.dataTransfer.effectAllowed = "move";
                          event.dataTransfer.setData("text/plain", id);
                          setDragged(id);
                        }}
                        onDragEnd={() => { setDragged(null); setDestination(null); }}
                        onKeyDown={(event) => {
                          if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
                          event.preventDefault();
                          const after = event.key === "ArrowDown";
                          const target = items[items.findIndex((item) => item.id === id) + (after ? 1 : -1)];
                          if (target) onMove(id, target.id, after);
                        }}>
                        <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                          <circle cx="6" cy="4" r="1" /><circle cx="10" cy="4" r="1" />
                          <circle cx="6" cy="8" r="1" /><circle cx="10" cy="8" r="1" />
                          <circle cx="6" cy="12" r="1" /><circle cx="10" cy="12" r="1" />
                        </svg>
                      </button>}
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </aside>
  );
}
