import { useState } from "react";
import { Menu, X } from "lucide-react";
import { scrollToSection } from "@/lib/scrollToSection";

const navigationItems = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSectionClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    scrollToSection(sectionId);
    setIsOpen(false);
  };

  return (
    <header className="site-nav">
      <div className="page-container nav-inner">
        <a
          className="brand-link"
          href="#home"
          onClick={(event) => handleSectionClick(event, "home")}
        >
          Harsh Chelimela <span className="brand-dot" aria-hidden="true" />
        </a>

        <nav
          className={`nav-links${isOpen ? " is-open" : ""}`}
          id="site-navigation"
          aria-label="Main navigation"
        >
          {navigationItems.map((item) => (
            <a
              className="nav-link"
              href={`#${item.id}`}
              key={item.id}
              onClick={(event) => handleSectionClick(event, item.id)}
            >
              {item.label}
            </a>
          ))}
          <a
            className="nav-cta"
            href="#contact"
            onClick={(event) => handleSectionClick(event, "contact")}
          >
            Contact
          </a>
        </nav>

        <button
          className="nav-toggle"
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="site-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
