import type { CompetencyId, SkillCategoryId } from "./career";

export type { CompetencyId, SkillCategoryId } from "./career";

export interface PortfolioPageIdentity {
  readonly id: string;
}

export interface PortfolioPageProps {
  pageId: PortfolioPageIdentity["id"];
  pageNumber: number;
}

export type ChapterSection = "resume" | "career" | "personal";
export type PortfolioSection = "cover" | ChapterSection | "closing";
export type PortfolioPageType = "cover" | "chapter" | "content" | "closing";
export interface PortfolioPageDefinition extends PortfolioPageIdentity {
  readonly title: string;
  readonly section: PortfolioSection;
  readonly type: PortfolioPageType;
  readonly defaultOrder: number;
}

export interface ProfileVariant {
  readonly role: string;
  readonly focus: string;
  readonly summary: readonly string[];
  readonly competencyIds: readonly CompetencyId[];
  readonly skillCategoryIds: readonly SkillCategoryId[];
}

export interface ResolvedPortfolioPage {
  readonly definition: PortfolioPageDefinition;
  readonly pageNumber: number;
  readonly chapterNumber?: number;
  readonly chapterLabel?: string;
}
