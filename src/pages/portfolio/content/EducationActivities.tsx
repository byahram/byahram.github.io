import { SectionTitle } from "./elements";
import { aiProjects } from "../data/activities";
import { competitions } from "../data/awards";
import { aiEducation } from "../../resume/data";

export function EducationActivities() {
  return (
    <div className="resume-sections">
      <section>
        <SectionTitle title="AI Education" />
        <div className="resume-two-columns">
          {aiEducation.map(({ title, period, focus, detail }) => (
            <div key={title} className="document-card">
              <h4 className="resume-item-title">{title}</h4>
              <p className="metadata">{period} · {focus}</p>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </section>
      <section>
        <SectionTitle title="Selected AI Projects" />
        <div>
          {aiProjects.map(({ title, focus, detail }) => (
            <div key={title} className="resume-row">
              <h4 className="resume-item-title">{title}</h4>
              <div><p>{focus}</p><p className="metadata">{detail}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section>
        <SectionTitle title="Awards & Competitions" />
        {competitions.filter(({ kind }) => kind === "award").map(({ title, date, detail }) => (
          <div key={title} className="document-card document-card-award">
            <p className="metadata">{date} · 수상</p>
            <h4 className="resume-item-title">{title}</h4>
            <p>{detail}</p>
          </div>
        ))}
        <ul className="resume-entries resume-competition-list">
          {competitions.filter(({ kind }) => kind === "participation").map(({ title, date }) => (
            <li key={title}>
              <strong className="resume-item-title">{title}</strong>
              <p className="metadata">{date ? `${date} · 참가` : "참가"}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
