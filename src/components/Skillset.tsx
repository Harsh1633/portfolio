import SectionHeading from "@/components/SectionHeading";
import { skillsetData } from "@/data/skillsetdata";

const Skillset = () => (
  <section className="content-section skills-section" id="skills">
    <div className="page-container">
      <SectionHeading
        eyebrow="Technical skills"
        title="A practical engineering toolkit."
        description="Languages, frameworks, APIs, and workflows used across mobile and web product development."
      />
      <div className="skills-grid">
        {skillsetData.map((section) => (
          <article className="skill-card" key={section.id}>
            <h3 className="skill-category">{section.label}</h3>
            <p className="skill-stack">{section.stack}</p>
            <ul className="skill-list">
              {section.skills.map((skill) => (
                <li className="skill-entry" key={skill.title}>
                  <h4>{skill.title}</h4>
                  <p>{skill.description}</p>
                </li>
              ))}
            </ul>
            {section.usagePatterns && (
              <div className="skill-extra-group">
                <span className="skill-extra-label">Usage patterns</span>
                <div className="skill-extras">
                  {section.usagePatterns.map((pattern) => <span key={pattern}>{pattern}</span>)}
                </div>
              </div>
            )}
            {section.notes && (
              <div className="skill-extra-group">
                <span className="skill-extra-label">Product principles</span>
                <div className="skill-extras">
                  {section.notes.map((note) => <span key={note}>{note}</span>)}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Skillset;
