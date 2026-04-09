export function GuideShell({ eyebrow, title, description, sidebar, children }) {
  return (
    <div className="guide-shell">
      <aside className="guide-sidebar">
        <div className="guide-brand">
          <span className="guide-brand__badge">Blinkit system</span>
          <h2>Fast grocery UI, translated into a Storybook guide.</h2>
          <p>
            A quick walkthrough for designers and developers working with high-clarity
            retail patterns, fast scanning, and delivery-first merchandising.
          </p>
        </div>
        <div className="guide-sidebar__section">
          <p className="guide-sidebar__label">Inside this story</p>
          {sidebar}
        </div>
      </aside>
      <main className="guide-content">
        <header className="guide-hero">
          <p className="guide-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </header>
        <section className="guide-body">{children}</section>
      </main>
    </div>
  );
}
