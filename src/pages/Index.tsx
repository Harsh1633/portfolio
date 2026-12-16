import Hero from "@/components/Hero";
import Navbar from "@/components/NavBar";
import ProjectsTimeline from "@/components/project_components/ProjectsTimeline";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Skillset from "@/components/Skillset";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/portfolio";

const Index = () => (
  <main className="portfolio-shell">
    <Navbar />
    <Hero />

    <section className="content-section about-section" id="about">
      <div className="page-container about-layout">
        <SectionHeading eyebrow="About" title="An engineer who cares about the details." />
        <div className="about-copy">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>

    <Experience />
    <ProjectsTimeline />
    <Skillset />
    <Education />
    <Contact />
    <Footer />
  </main>
);

export default Index;
