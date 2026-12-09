import type { PortfolioProject } from "../../../types/project";
import { builderthon } from "./builderthon";
import { gec } from "./gec";
import { janggun } from "./janggun";
import { mindlog } from "./mindlog";

export const personalProjects = {
  janggun, mindlog, gec, builderthon,
} satisfies Record<string, PortfolioProject>;
