import { A4Page } from "../layout/A4Page";
import { ChapterCover } from "../layout/ChapterCover";
import { PageHeader } from "../layout/PageHeader";
import { CompetitionsPage } from "../projects/CompetitionsPage";
import { ProjectPage } from "../projects/ProjectPage";
import { AboutMe } from "./AboutMe";
import { PortfolioCover } from "./PortfolioCover";
import { CoreCompetencies } from "./resume/CoreCompetencies";
import { EducationActivities } from "./resume/EducationActivities";
import { WorkExperience } from "./resume/WorkExperience";
import { closing } from "@/data/closing";
import { portfolioPages } from "@/data/portfolio-pages";
import { personalProjects } from "@/data/projects/personal";
import { primaryProfile, profile } from "@/data/profile";
import type { ProfileVariant } from "@/types/portfolio";

const representative: ProfileVariant = {
  ...primaryProfile,
  competencyIds: ["frontend-engineering", "backend-api-engineering", "ai-engineering", "performance-devops"],
  skillCategoryIds: ["languages", "frontend", "state", "backend", "database", "ai", "devops"],
};

const chapters = {
  resume: [1, "Resume"],
  career: [2, "Career Projects"],
  personal: [3, "Personal Projects"],
} as const;

export function PageRenderer({ definition, pageNumber = definition.defaultOrder }: { definition: (typeof portfolioPages)[number]; pageNumber?: number }) {
  const { id, title, section, type } = definition;
  const pageProps = { pageId: id, pageNumber };
  if (section === "cover" || section === "closing") {
    return <PortfolioCover {...pageProps} title={section === "closing" ? closing.title : title}
      profile={{ name: profile.englishName, year: profile.year, role: representative.role, focus: representative.focus }} />;
  }
  const [chapterNumber, name] = chapters[section];
  if (type === "chapter") return <ChapterCover {...pageProps} chapterNumber={chapterNumber} title={title} />;
  const chapterLabel = `${String(chapterNumber).padStart(2, "0")} / ${name.toUpperCase()}`;
  const page = { definition, pageNumber, chapterLabel };

  switch (id) {
    case "about-me": return <AboutMe page={page} variant={representative} />;
    case "core-competencies": return <CoreCompetencies page={page} variant={representative} />;
    case "work-experience": return <WorkExperience page={page} variant={representative} />;
    case "education-activities": return <EducationActivities page={page} />;
    case "ai-data-competitions": return <CompetitionsPage page={page} />;
    case "janggun":
    case "mindlog":
    case "gec":
    case "builderthon":
      return <ProjectPage page={page} project={personalProjects[id]} view="case-study" />;
    default:
      return <A4Page {...pageProps} header={<PageHeader chapterLabel={chapterLabel} title={title} />}>
        <p className="metadata">Project details are pending publication approval.</p>
      </A4Page>;
  }
}
