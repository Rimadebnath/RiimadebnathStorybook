export function FeatureCallout({ title, description, tone = 'default' }) {
  return (
    <article className={`feature-callout feature-callout--${tone}`}>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
