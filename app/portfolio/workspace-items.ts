import { portfolioPages, type MasterPageId } from "@/data/portfolio-pages";

type Page = (typeof portfolioPages)[number];
export type WorkspaceItem = { id: string; title: string; section: Page["section"]; movable: boolean; pageIds: readonly MasterPageId[] };

const projectBlocks = {
  "career-project-1": ["web-saas", "career-project-2"],
  "career-project-4": ["llm-translation", "career-project-5"],
  "career-project-6": ["seo-geo", "career-project-7"],
  "career-project-10": ["b2b-platform", "career-project-11"],
} as const;

const details = new Set<MasterPageId>(Object.values(projectBlocks).map(([, id]) => id));

export const workspaceItems: WorkspaceItem[] = portfolioPages.flatMap((page) => {
  if (details.has(page.id)) return [];
  const block = projectBlocks[page.id as keyof typeof projectBlocks];
  return [{
    id: block ? `project:${block[0]}` : `item:${page.id}`,
    title: page.id === "career-cover" ? "Career Projects Cover" : page.title,
    section: page.section,
    movable: page.type === "content",
    pageIds: block ? [page.id, block[1]] : [page.id],
  }];
});

export const itemsById = new Map(workspaceItems.map((item) => [item.id, item]));
const sectionOrder = [...new Set(workspaceItems.map(({ section }) => section))];
const itemIds = workspaceItems.map(({ id }) => id);
const pageIds = new Set<string>(portfolioPages.map(({ id }) => id));
const itemByPage = new Map(workspaceItems.flatMap((item) => item.pageIds.map((id) => [id, item.id] as const)));

export type Configuration = { orderedItemIds: string[]; selectedItemIds: string[] };
export const defaultConfiguration: Configuration = { orderedItemIds: itemIds, selectedItemIds: itemIds };

function isIdList(value: unknown, ids: { has(id: string): boolean }): value is string[] {
  return Array.isArray(value) && value.every((id) => typeof id === "string" && ids.has(id)) &&
    new Set(value).size === value.length;
}

function normalizeOrder(order: readonly string[]) {
  const positions = new Map(order.map((id, index) => [id, index]));
  return [...workspaceItems].sort((a, b) => {
    return sectionOrder.indexOf(a.section) - sectionOrder.indexOf(b.section) ||
      Number(a.movable) - Number(b.movable) || (positions.get(a.id) ?? 0) - (positions.get(b.id) ?? 0);
  }).map(({ id }) => id);
}

export function parseConfiguration(saved: unknown, legacy?: unknown): Configuration {
  if (saved && typeof saved === "object" && "orderedItemIds" in saved && "selectedItemIds" in saved &&
    isIdList(saved.orderedItemIds, itemsById) && saved.orderedItemIds.length === itemIds.length &&
    isIdList(saved.selectedItemIds, itemsById)) {
    return { orderedItemIds: normalizeOrder(saved.orderedItemIds), selectedItemIds: saved.selectedItemIds };
  }
  if (saved === null && legacy && typeof legacy === "object" && "orderedPageIds" in legacy && "selectedPageIds" in legacy &&
    isIdList(legacy.orderedPageIds, pageIds) && legacy.orderedPageIds.length === pageIds.size &&
    isIdList(legacy.selectedPageIds, pageIds)) {
    const selected = new Set(legacy.selectedPageIds);
    const order = legacy.orderedPageIds.map((id) => itemByPage.get(id as MasterPageId)!);
    return {
      orderedItemIds: normalizeOrder([...new Set(order)]),
      selectedItemIds: workspaceItems.filter((item) => item.pageIds.some((id) => selected.has(id))).map(({ id }) => id),
    };
  }
  return defaultConfiguration;
}

export function getPortfolioOutput(configuration: Configuration) {
  const selected = new Set(configuration.selectedItemIds);
  const orderedItemIds = configuration.orderedItemIds.filter((id) => selected.has(id));
  return { orderedItemIds, pageIds: orderedItemIds.flatMap((id) => itemsById.get(id)!.pageIds) };
}

export function canMoveItem(id: string, target: string) {
  const source = itemsById.get(id);
  const destination = itemsById.get(target);
  return id !== target && source?.movable && destination?.movable && source.section === destination.section;
}
