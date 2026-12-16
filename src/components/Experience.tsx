import SectionHeading from "@/components/SectionHeading";
import { workExperience } from "@/data/portfolio";

const Experience = () => (
  <section className="content-section experience-section" id="experience">
    <div className="page-container">
      <SectionHeading
        eyebrow="Experience"
        title="Mobile development grounded in real product work."
        description="Responsibilities and contributions across financial applications and cross-functional product teams."
      />
      <div className="experience-list">
        {workExperience.map((role) => (
          <article className="experience-item" key={`${role.company}-${role.role}`}>
            <div className="experience-period">{role.period}</div>
            <div className="experience-content">
              <div className="experience-heading">
                <div>
                  <h3 className="experience-role">{role.role}</h3>
                  <p className="experience-company">{role.company}</p>
                </div>
                <span className="experience-location">{role.location}</span>
              </div>
              <ul className="experience-highlights">
                {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
