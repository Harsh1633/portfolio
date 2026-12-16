import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/projects";

const ProjectsTimeline = () => (
  <section className="content-section projects-section" id="projects">
    <div className="page-container">
      <SectionHeading
        eyebrow="Selected projects"
        title="Software built around real-world workflows."
        description="A closer look at cross-platform products for financial services, onboarding, and reporting."
      />
      <div className="project-grid">
        {projects.map((project) => (
          <Link
            className="project-card"
            to={`/project/${project.id}`}
            key={project.id}
            aria-label={`View ${project.title} project details`}
          >
            <div className="project-cover">
              <img src={project.image} alt="" loading="lazy" />
            </div>
            <div className="project-card-body">
              <p className="project-type">{project.technologies[0] ?? "Project"}</p>
              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-summary">{project.shortDescription}</p>
              <div className="project-tech-list" aria-label={`${project.title} technologies`}>
                {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <div className="project-cta">
                <span>View project details</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsTimeline;
