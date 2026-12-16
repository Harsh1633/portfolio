import type { MouseEvent } from "react";
import { ArrowRight, Download, MapPin } from "lucide-react";
import profileImg from "@/assets/images/profile.jpg";
import resume from "@/assets/resume.pdf";
import { profile } from "@/data/portfolio";
import { scrollToSection } from "@/lib/scrollToSection";

const Hero = () => {
  const handleSectionClick = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="page-container hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {profile.title} <span aria-hidden="true">·</span> {profile.location}
          </p>
          <h1 className="hero-title" id="hero-title">
            Thoughtful mobile products, <span className="hero-highlight">built for real workflows.</span>
          </h1>
          <p className="hero-description">{profile.intro}</p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href="#projects"
              onClick={(event) => handleSectionClick(event, "projects")}
            >
              Explore projects <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              className="button button-secondary"
              href="#experience"
              onClick={(event) => handleSectionClick(event, "experience")}
            >
              View experience
            </a>
          </div>
          <a
            className="hero-resume-link"
            href={resume}
            download="Harsh_Chelimela_Resume.pdf"
          >
            <Download size={16} aria-hidden="true" />
            Download résumé
          </a>
        </div>

        <div className="hero-visual">
          <figure className="hero-portrait-card">
            <div className="hero-portrait-frame">
              <img src={profileImg} alt={`Portrait of ${profile.name}`} />
            </div>
            <figcaption className="hero-portrait-caption">
              <div>
                <p className="hero-person-name">{profile.name}</p>
                <p className="hero-person-role">{profile.title}</p>
              </div>
              <p className="hero-person-location">
                <MapPin size={14} aria-hidden="true" /> {profile.location}
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
