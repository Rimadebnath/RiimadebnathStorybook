export function MetricTile({ label, value, detail }) {
  return (
    <article className="metric-tile">
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{detail}</span>
    </article>
  );
}
