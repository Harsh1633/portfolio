import { BookOpen, GraduationCap } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { certifications, education } from "@/data/portfolio";

const Education = () => (
  <section className="content-section education-section" id="education">
    <div className="page-container">
      <SectionHeading eyebrow="Education & learning" title="A strong foundation, kept curious." />
      <div className="education-grid">
        {education.map((record) => (
          <article className="education-card" key={`${record.institution}-${record.degree}`}>
            <div className="education-header">
              <div>
                <h3>{record.degree}</h3>
                <p className="education-institution">{record.field} · {record.institution}</p>
                <p className="education-period">{record.period}</p>
              </div>
              <span className="education-grade">{record.grade}</span>
            </div>
            <p className="education-detail"><strong>Academic achievement</strong><br />{record.achievement}</p>
            <p className="education-detail"><strong>Coursework</strong></p>
            <div className="education-tag-list">
              {record.coursework.map((course) => <span key={course}>{course}</span>)}
            </div>
            <p className="education-detail"><strong>Beyond the classroom</strong><br />{record.extracurricular}</p>
          </article>
        ))}

        <aside className="education-card certification-card">
          <BookOpen size={22} color="hsl(var(--primary))" aria-hidden="true" />
          <h3 style={{ marginTop: 16 }}>Certifications</h3>
          <ul className="certification-list">
            {certifications.map((certification) => <li key={certification}>{certification}</li>)}
          </ul>
        </aside>
      </div>
    </div>
  </section>
);

export default Education;
