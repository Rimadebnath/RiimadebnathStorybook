export function PromoBanner({ title, subtitle, tag }) {
  return (
    <article className="promo-banner">
      <div>
        <span>{tag}</span>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
      <div className="promo-banner__pulse">
        <div />
        <div />
        <div />
      </div>
    </article>
  );
}
