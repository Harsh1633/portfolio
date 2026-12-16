interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}

const SectionHeading = ({ eyebrow, title, description, centered = false }: SectionHeadingProps) => (
  <div className={`section-heading${centered ? " is-centered" : ""}`}>
    <p className="section-eyebrow">{eyebrow}</p>
    <h2 className="section-title">{title}</h2>
    {description && <p className="section-description">{description}</p>}
  </div>
);

export default SectionHeading;
