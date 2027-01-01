export interface PortfolioWorkflow {
  readonly label: string;
  readonly note: string;
  readonly steps: readonly string[];
}

export interface PortfolioProject {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly period?: string;
  readonly projectType?: string;
  readonly summary: string;
  readonly responsibilities: readonly { text: string }[];
  readonly techStack?: readonly string[];
  readonly decisions?: readonly { challenge: string; solution: string }[];
  readonly imageCaption?: string;
  readonly architecture?: PortfolioWorkflow;
}
