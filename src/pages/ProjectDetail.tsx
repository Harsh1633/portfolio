import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, ExternalLink, Github, Smartphone } from "lucide-react";
import { projects } from "@/data/projects";
import { Button } from "@/components/ui/button";

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((item) => item.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  if (!project) {
    return (
      <main className="not-found-page">
        <h1>Project not found</h1>
        <p>This project may have moved or been removed.</p>
        <Link className="button button-primary" to="/">Return to portfolio</Link>
      </main>
    );
  }

  return (
    <main className="detail-page">
      <header className="detail-topbar">
        <div className="page-container detail-topbar-inner">
          <Link className="detail-back" to="/">
            <ArrowLeft size={17} aria-hidden="true" /> Back to portfolio
          </Link>
          <Link className="detail-brand" to="/">
            Harsh Chelimela <span className="brand-dot" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <section className="page-container project-detail-hero" aria-labelledby="project-title">
        <div className="project-detail-copy">
          <p className="project-detail-eyebrow">Selected project</p>
          <h1 className="project-detail-title" id="project-title">{project.title}</h1>
          <p className="project-detail-summary">{project.shortDescription}</p>
          <div className="detail-tech-list" aria-label="Technologies">
            {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <div className="detail-actions">
            {project.playStoreLink && (
              <a className="button button-primary" href={project.playStoreLink} target="_blank" rel="noopener noreferrer">
                <Smartphone size={17} aria-hidden="true" /> Google Play <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {project.appStoreLink && (
              <a className="button button-secondary" href={project.appStoreLink} target="_blank" rel="noopener noreferrer">
                <Smartphone size={17} aria-hidden="true" /> App Store <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {project.githubLink && (
              <a className="button button-secondary" href={project.githubLink} target="_blank" rel="noopener noreferrer">
                <Github size={17} aria-hidden="true" /> GitHub <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {project.liveLink && (
              <a className="button button-secondary" href={project.liveLink} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={16} aria-hidden="true" /> Live demo
              </a>
            )}
          </div>
        </div>
        <div className="detail-image-frame">
          <img className="detail-image" src={project.image} alt={`${project.title} project mark`} />
        </div>
      </section>

      <div className="page-container detail-body">
        <section className="detail-overview" aria-labelledby="overview-title">
          <div>
            <p className="section-eyebrow">Overview</p>
            <h2 className="detail-section-title" id="overview-title">About this project</h2>
          </div>
          <p className="project-description">{project.fullDescription}</p>
        </section>

        <section className="features-section" aria-labelledby="features-title">
          <p className="section-eyebrow">What it includes</p>
          <h2 className="detail-section-title" id="features-title">Key features</h2>
          <div className="features-grid">
            {project.features.map((feature, index) => (
              <article className="feature-card" key={`${project.id}-${feature}`}>
                <span className="feature-number">{String(index + 1).padStart(2, "0")}</span>
                <p>{feature}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="detail-endbar">
          <Link className="button button-secondary" to="/">
            <ArrowLeft size={16} aria-hidden="true" /> Back to all projects <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
};

export default ProjectDetail;
