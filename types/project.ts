import type { JobPosition } from "./career";

export type ProjectStatus = "confirmed" | "needs-verification";

export interface ProjectImageAsset {
  readonly src?: `/projects/${string}`;
  readonly alt: string;
  readonly caption?: string;
}

export interface ProjectMetric {
  readonly label: string;
  readonly value?: string | number;
  readonly unit?: string;
  readonly before?: number;
  readonly after?: number;
  readonly description?: string;
  readonly measurementContext?: string;
  readonly verificationStatus: ProjectStatus;
}

export interface ProjectWorkflow {
  readonly label: string;
  readonly note: string;
  readonly steps: readonly string[];
}

export interface PortfolioProject {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly company?: string;
  readonly projectType?: string;
  readonly period?: string;
  readonly role?: string;
  readonly summary: string;
  readonly responsibilities: readonly { text: string; emphasis?: readonly JobPosition[] }[];
  readonly techStack?: readonly string[];
  readonly implementation?: readonly { title: string; text: string }[];
  readonly decisions?: readonly { challenge: string; solution: string }[];
  readonly award?: string;
  readonly outcomes?: readonly string[];
  readonly metrics?: readonly ProjectMetric[];
  readonly images?: readonly ProjectImageAsset[];
  readonly architecture?: ProjectWorkflow;
  readonly verificationStatus: ProjectStatus;
  readonly review: readonly string[];
}

export interface CareerProject extends PortfolioProject {
  readonly company: string;
  readonly role: string;
}
