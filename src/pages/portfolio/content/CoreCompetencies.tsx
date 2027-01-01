import { SectionTitle, TechStack } from "./elements";
import { competencies } from "../data/competencies";
import { skills } from "../../resume/data";

export function CoreCompetencies() {
  return (
    <div className="resume-sections">
      <div className="resume-two-columns">
        {Object.entries(competencies).map(([id, { title, details }], index) => {
          return (
            <section key={id} className="document-card" data-competency={id}>
              <div className="competency-heading">
                <p className="metadata competency-number">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="resume-item-title">{title}</h3>
              </div>
              <ul className="resume-bullets">{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </section>
          );
        })}
      </div>
      <section>
        <SectionTitle title="Technical Skills" />
        <div>
          {Object.entries(skills).map(([id, { title, technologies }]) => {
            return (
              <div key={id} className="resume-row skill-row" data-skill-category={id}>
                <h4 className="resume-item-title">{id === "languages" ? "Languages" : title}</h4>
                <TechStack technologies={technologies} separators />
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
