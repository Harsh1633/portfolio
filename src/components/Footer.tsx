import { scrollToSection } from "@/lib/scrollToSection";
import { profile } from "@/data/portfolio";

const Footer = () => (
  <footer className="site-footer">
    <div className="page-container footer-inner">
      <p className="footer-meta">© {new Date().getFullYear()} {profile.name}</p>
      <p className="footer-meta">{profile.title} · {profile.location}</p>
      <button className="back-to-top" type="button" onClick={() => scrollToSection("home")}>
        Back to top ↑
      </button>
    </div>
  </footer>
);

export default Footer;
