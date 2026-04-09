export function TokenSwatch({ name, value, usage }) {
  return (
    <article className="token-swatch">
      <div className="token-swatch__color" style={{ background: value }} />
      <div className="token-swatch__meta">
        <strong>{name}</strong>
        <code>{value}</code>
        <p>{usage}</p>
      </div>
    </article>
  );
}
