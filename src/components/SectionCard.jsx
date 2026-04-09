export function SectionCard({ kicker, title, description, children }) {
  return (
    <section className="section-card">
      <div className="section-card__header">
        <p>{kicker}</p>
        <h2>{title}</h2>
        <span>{description}</span>
      </div>
      <div className="section-card__body">{children}</div>
    </section>
  );
}
