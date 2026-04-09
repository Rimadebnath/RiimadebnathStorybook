export function GroceryCard({ title, meta, price, unit, tag }) {
  return (
    <article className="grocery-card">
      <div className="grocery-card__visual">
        <span>{tag}</span>
      </div>
      <div className="grocery-card__content">
        <h3>{title}</h3>
        <p>{meta}</p>
        <div className="grocery-card__footer">
          <div>
            <strong>{price}</strong>
            <span>{unit}</span>
          </div>
          <button type="button">ADD</button>
        </div>
      </div>
    </article>
  );
}
