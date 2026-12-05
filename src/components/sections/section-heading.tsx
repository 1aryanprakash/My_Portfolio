export function SectionHeading({
  title,
  label,
  description,
}: {
  title: string;
  label?: string;
  description?: string;
}) {
  return (
    <header className="section-heading">
      {label && <span className="eyebrow">{label}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  );
}
