export function CategoryTile({ icon, title, caption, accent = 'lime' }) {
  return (
    <article className={`category-tile category-tile--${accent}`}>
      <div className="category-tile__icon">{icon}</div>
      <div>
        <h3>{title}</h3>
        <p>{caption}</p>
      </div>
    </article>
  );
}
