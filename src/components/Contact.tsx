import { Github, Linkedin, Mail, Phone, Download, ArrowUpRight } from "lucide-react";
import resume from "@/assets/resume.pdf";
import { profile } from "@/data/portfolio";

type ContactIcon = typeof Mail;

const contactLinks: { label: string; value: string; href: string; icon: ContactIcon; external?: boolean }[] = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`, icon: Phone },
  { label: "LinkedIn", value: "View profile", href: profile.linkedin, icon: Linkedin, external: true },
  { label: "GitHub", value: "View repositories", href: profile.github, icon: Github, external: true },
];

const Contact = () => (
  <section className="contact-section" id="contact">
    <div className="page-container contact-grid">
      <div>
        <p className="contact-eyebrow">Contact</p>
        <h2 className="contact-title">Let’s start a conversation.</h2>
        <p className="contact-intro">
          For professional opportunities, project conversations, or collaboration, reach me through any of these channels.
        </p>
        <a className="button contact-button" href={`mailto:${profile.email}`}>
          Send an email <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>

      <div className="contact-list">
        {contactLinks.map((link) => {
          const Icon = link.icon;
          return (
            <a
              className="contact-link"
              href={link.href}
              key={link.label}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
            >
              <span className="contact-link-icon"><Icon size={18} aria-hidden="true" /></span>
              <span className="contact-link-copy">
                <span>{link.label}</span>
                <strong>{link.value}</strong>
              </span>
            </a>
          );
        })}
        <a className="contact-link" href={resume} download="Harsh_Chelimela_Resume.pdf">
          <span className="contact-link-icon"><Download size={18} aria-hidden="true" /></span>
          <span className="contact-link-copy">
            <span>Résumé</span>
            <strong>Download PDF</strong>
          </span>
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
