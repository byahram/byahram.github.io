import { competitions } from "../../awards";

export const aiDataCompetitions = competitions.filter(({ kind }) => kind === "participation").slice(0, 2);
