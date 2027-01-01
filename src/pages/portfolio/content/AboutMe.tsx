import { portfolioProfile } from "../data/profile";
import { SectionTitle, ImagePlaceholder } from "./elements";
import { academicEducation, certifications, globalActivities, profile } from "../../resume/data";

const recentActivities = [...globalActivities].sort((a, b) => b.date.localeCompare(a.date));

export function AboutMe() {
  return (
    <div className="resume-sections">
      <div className="about-intro">
        <ImagePlaceholder aspectRatio="4 / 5" label="Profile photo pending" />
        <div className="about-copy">
          <div className="about-profile">
            <p className="profile-name">{profile.koreanName} <span lang="en">{profile.englishName}</span></p>
            <p className="metadata">{portfolioProfile.role}</p>
          </div>
          <section className="resume-summary">
            <SectionTitle title="Summary" />
            {portfolioProfile.summary.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        </div>
      </div>
      <div className="resume-two-columns">
        <section>
          <SectionTitle title="Education" />
          <ul className="resume-entries">
            {academicEducation.map(({ title, period, detail }) => (
              <li key={title}><strong className="resume-item-title">{title}</strong><p className="metadata">{period}</p><p>{detail}</p></li>
            ))}
          </ul>
        </section>
        <section>
          <SectionTitle title="Certifications" />
          <ul className="resume-entries">
            {certifications.map(({ title, date }) => (
              <li key={title}><strong className="resume-item-title">{title}</strong><p className="metadata">{date}</p></li>
            ))}
          </ul>
        </section>
      </div>
      <section>
        <SectionTitle title="Global Activities" />
        <ul className="resume-two-columns">
          {recentActivities.map(({ title, date, detail }) => (
            <li key={title}><strong className="resume-item-title">{title}</strong><p className="metadata">{date}</p>{detail && <p>{detail}</p>}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
