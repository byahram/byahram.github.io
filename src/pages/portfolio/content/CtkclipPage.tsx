import { SectionTitle, TechStack, ImagePlaceholder } from "./elements";
import { ctkclip, ctkclipScreenshots } from "../data/ctkclip";

type CaseKey = keyof typeof ctkclip.cases;

function Screenshot({ name }: { name: keyof typeof ctkclipScreenshots }) {
  const asset = ctkclipScreenshots[name];
  return <div data-image-slot={asset.id}><ImagePlaceholder aspectRatio="16 / 9" label="Service screenshot pending" caption={asset.caption} /></div>;
}

function Overview() {
  return (
    <>
      <div className="project-intro">
        <dl className="project-metadata">
          {[
            ["Role", ctkclip.role],
            ["Period", ctkclip.period],
            ["Domain", ctkclip.domain],
          ].map(([label, value]) => <div key={label}><dt className="metadata">{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <section>
          <SectionTitle title="Overview" />
          <p>{ctkclip.overview}</p>
          <p>{ctkclip.goal}</p>
        </section>
      </div>
      <section>
        <SectionTitle title="Platform Architecture" />
        <figure className="ctk-architecture" aria-label="CTKCLIP 사이트 역할과 대표 데이터 흐름">
          <div className="ctk-three-columns">
            {ctkclip.sites.map(({ title, features }) => (
              <div className="document-card" key={title}>
                <p className="resume-item-title">{title}</p>
                <ul className="resume-bullets">{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </div>
            ))}
          </div>
          <figcaption className="ctk-flow">
            {ctkclip.flows.map(({ route, text }) => (
              <p key={route}><strong>{route}</strong><span>{text}</span></p>
            ))}
          </figcaption>
        </figure>
      </section>
      <section>
        <SectionTitle title="Tech Stack" />
        <TechStack technologies={ctkclip.technologies} />
      </section>
      <div className="ctk-gallery"><Screenshot name="user" /><Screenshot name="partner" /><Screenshot name="form" /></div>
      <nav className="ctk-links metadata" aria-label="Links & References">
        {ctkclip.links.map(({ label, url }) => <a key={url} href={url}>{label}</a>)}
      </nav>
    </>
  );
}

const caseOrder: readonly CaseKey[] = ["seo", "form", "cms", "registration"];

function Contributions() {
  return (
    <section>
      <SectionTitle title="Technical Challenges" />
      <div className="ctk-cases">
        {caseOrder.map((name) => {
          const item = ctkclip.cases[name];
          return (
            <div className="project-decision" key={name}>
              <h4 className="resume-item-title">{item.title}</h4>
              <dl className="ctk-case-steps">
                <div><dt>Problem</dt><dd>{item.problem}</dd></div>
                <div><dt>Implementation</dt><dd>{item.implementation}</dd></div>
                <div><dt>Outcome</dt><dd>{item.outcome}</dd></div>
              </dl>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Results() {
  return (
    <>
      <Contributions />
      <section>
        <SectionTitle title="Quantitative Results" />
        <dl className="ctk-three-columns">
          {ctkclip.metricLabels.map((label) => (
            <div className="document-card" key={label}>
              <dt className="metadata">{label}</dt>
              <dd className="ctk-metric">—</dd>
            </div>
          ))}
        </dl>
        <p className="image-caption">서비스 지표 · 공개 범위 확인 후 표시합니다.</p>
      </section>
      <div className="ctk-findings">
        <div className="ctk-gallery"><Screenshot name="seo" /><Screenshot name="cms" /><Screenshot name="registration" /></div>
        <section>
          <SectionTitle title="Retrospective" />
          <ul className="resume-bullets">{ctkclip.retrospective.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>
    </>
  );
}

export function CtkclipPage({ view }: { view: "overview" | "results" }) {
  return (
    <div className="project-sections ctk-project" data-project="ctkclip" data-project-view={view}>
      {view === "overview" ? <Overview /> : <Results />}
    </div>
  );
}
