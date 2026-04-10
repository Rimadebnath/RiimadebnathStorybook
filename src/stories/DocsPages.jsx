import { CategoryTile } from '../components/CategoryTile';
import { FeatureCallout } from '../components/FeatureCallout';
import { GroceryCard } from '../components/GroceryCard';
import { GuideShell } from '../components/GuideShell';
import { MetricTile } from '../components/MetricTile';
import { PromoBanner } from '../components/PromoBanner';
import { SectionCard } from '../components/SectionCard';
import { TokenSwatch } from '../components/TokenSwatch';

function SidebarList({ items }) {
  return (
    <ul className="sidebar-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function SpecTable({ rows }) {
  return (
    <div className="doc-table">
      {rows.map((row) => (
        <div className="doc-table__row" key={row.label}>
          <strong>{row.label}</strong>
          <span>{row.value}</span>
        </div>
      ))}
    </div>
  );
}

export function IntroPage() {
  return (
    <GuideShell
      eyebrow="Getting Started / Intro"
      title="Blinkit Commerce System"
      description="A Blinkit-inspired design system organized like a formal documentation site. It keeps the quick-commerce behavior and visual warmth, but presents it with clearer onboarding for designers and developers."
      sidebar={<SidebarList items={['Purpose', 'Audience', 'Navigation', 'Live surfaces']} />}
    >
      <div className="guide-grid guide-grid--metrics">
        <MetricTile label="Primary use case" value="Quick commerce" detail="Browse, compare, and add products in the fewest possible steps." />
        <MetricTile label="Experience bias" value="Fast scanning" detail="Strong content grouping and short decision loops." />
        <MetricTile label="Reference tone" value="Blinkit-inspired" detail="Retail warmth balanced with system-documentation clarity." />
      </div>

      <SectionCard
        kicker="About"
        title="What this Storybook does"
        description="This version follows the structure of a mature design-system reference instead of a showcase-first gallery."
      >
        <div className="doc-columns">
          <FeatureCallout title="For designers" description="Understand the system principles, component purpose, and layout rules before making new screens." />
          <FeatureCallout title="For developers" description="Read the same pages to see what each pattern is for, where it fits, and how it composes." />
          <FeatureCallout title="For teams" description="Use the documentation structure to align product, design, and implementation decisions faster." tone="accent" />
        </div>
        <SpecTable
          rows={[
            { label: 'Story groups', value: 'Getting Started, Foundations, Components, Patterns' },
            { label: 'Primary behavior', value: 'Reassure users and reduce time-to-decision' },
            { label: 'Design stance', value: 'Use merchandising as guidance, not decoration' },
          ]}
        />
      </SectionCard>

      <SectionCard
        kicker="Observed reference cues"
        title="What was preserved from Blinkit"
        description="These were the strongest visible behaviors worth translating into a reusable system."
      >
        <div className="feature-grid">
          <FeatureCallout title="Utility-led navigation" description="Location, search, account, and cart stay central to the browsing experience." />
          <FeatureCallout title="Category-first discovery" description="Large browse decisions happen through visible grouping before detailed search." />
          <FeatureCallout title="Compact shelf logic" description="Product cards compress title, pack size, price, and add-to-cart into one quick read." />
        </div>
      </SectionCard>

      <PromoBanner
        tag="System statement"
        title="Design for reassurance at speed"
        subtitle="Every page should help users answer what they can get now, what it costs, and what to do next."
      />
    </GuideShell>
  );
}

export function PrinciplesPage() {
  return (
    <GuideShell
      eyebrow="Getting Started / Principles"
      title="Core principles"
      description="These principles keep the design system aligned with Blinkit's quick-commerce model while making the output easier to document and maintain."
      sidebar={<SidebarList items={['Decision speed', 'Merchandising logic', 'Hierarchy', 'Action clarity']} />}
    >
      <SectionCard kicker="Principle 1" title="Reduce the time to first decision" description="Users should understand the next meaningful action almost instantly.">
        <SpecTable
          rows={[
            { label: 'Lead with', value: 'Availability, search, category shortcuts, and cart state' },
            { label: 'Avoid', value: 'Decorative distractions before the first actionable choices' },
            { label: 'Reason', value: 'Quick commerce works best when cognitive load stays low from the first screen' },
          ]}
        />
      </SectionCard>

      <SectionCard kicker="Principle 2" title="Use promotions as guidance" description="Promotional surfaces should point users toward a useful browse or purchase path.">
        <div className="doc-columns">
          <FeatureCallout title="Shelf-first promotions" description="A banner should connect to a category, offer, or curated selection." />
          <FeatureCallout title="Short campaign language" description="Write like retail signage, not a marketing landing page." />
          <FeatureCallout title="Obvious continuation" description="Every highlighted surface should end in browse, compare, or add." tone="accent" />
        </div>
      </SectionCard>

      <SectionCard kicker="Principle 3" title="Keep dense interfaces calm" description="The interface can hold a lot of information if the layout rhythm stays predictable.">
        <div className="guide-grid guide-grid--three">
          <MetricTile label="Headline length" value="2-6 words" detail="Short enough to scan without rereading." />
          <MetricTile label="Support copy" value="1 sentence" detail="Only add context that changes a decision." />
          <MetricTile label="Preferred radius" value="18-24 px" detail="Rounded shapes soften dense retail layouts." />
        </div>
      </SectionCard>
    </GuideShell>
  );
}

export function FoundationsPage() {
  return (
    <GuideShell
      eyebrow="Foundations / Brand"
      title="Foundations"
      description="These foundations shift the project closer to a reference design system while preserving the recognizable Blinkit-inspired palette and pacing."
      sidebar={<SidebarList items={['Color', 'Typography', 'Spacing', 'Usage rules']} />}
    >
      <SectionCard kicker="Color" title="Retail palette with neutral docs framing" description="Bright commerce accents sit inside a more restrained documentation shell.">
        <div className="token-grid">
          <TokenSwatch name="brand.sun" value="#f4cf39" usage="Offer bands, highlights, emphasis blocks." />
          <TokenSwatch name="brand.leaf" value="#2f9e44" usage="Positive actions, add-to-cart, and confirmation." />
          <TokenSwatch name="brand.ink" value="#202227" usage="Labels, titles, product data, and navigation." />
          <TokenSwatch name="surface.canvas" value="#f3f5f7" usage="Documentation canvas and story framing." />
          <TokenSwatch name="surface.card" value="#ffffff" usage="Cards, examples, and content panels." />
          <TokenSwatch name="accent.alert" value="#eb5757" usage="Inventory pressure and urgency states." />
        </div>
      </SectionCard>

      <SectionCard kicker="Typography" title="Direct copy over decorative copy" description="Information scent is more important than narrative tone.">
        <SpecTable
          rows={[
            { label: 'Display role', value: 'Large page titles and key merchandising messages' },
            { label: 'Body role', value: 'Support text, guidance, and implementation context' },
            { label: 'Voice', value: 'Clear, operational, concise, and lightly friendly' },
          ]}
        />
      </SectionCard>

      <SectionCard kicker="Spacing" title="Predictable rhythm" description="Documentation pages and UI previews should feel related, not like separate products.">
        <div className="doc-columns">
          <FeatureCallout title="Outer frame" description="Use visible outer spacing so dense sections feel intentional and grouped." />
          <FeatureCallout title="Internal padding" description="Keep card padding consistent across guidance and examples." />
          <FeatureCallout title="Section separation" description="Make shifts between topics easy to notice without using heavy borders everywhere." tone="accent" />
        </div>
      </SectionCard>
    </GuideShell>
  );
}

export function ComponentsPage() {
  return (
    <GuideShell
      eyebrow="Components / Commerce"
      title="Commerce components"
      description="These are the reusable building blocks for browse, highlight, compare, and add-to-cart behavior."
      sidebar={<SidebarList items={['Category tiles', 'Promo banners', 'Shelf cards', 'Composition']} />}
    >
      <SectionCard kicker="Category tiles" title="Fast entry points" description="Category cards should help users start browsing with almost no friction.">
        <div className="category-grid">
          <CategoryTile icon="D" title="Milk and Dairy" caption="Recurring purchases and low-hesitation staples." />
          <CategoryTile icon="F" title="Fresh Produce" caption="High-color browsing and freshness-based selection." accent="sun" />
          <CategoryTile icon="S" title="Snacks" caption="Impulse-friendly shelves and quick add-ons." accent="tomato" />
        </div>
      </SectionCard>

      <SectionCard kicker="Promo banner" title="Promotional surface" description="Promotional modules should explain the offer and support the next browse step.">
        <PromoBanner
          tag="Campaign example"
          title="Weekend essentials under 99"
          subtitle="Use a single message with a clear promise, then route users toward a relevant shelf or category."
        />
      </SectionCard>

      <SectionCard kicker="Shelf card" title="Product cards" description="Each card should resolve value, quantity, and the next action in one glance.">
        <div className="product-grid">
          <GroceryCard title="Amul Taaza Toned Milk" meta="500 ml | chilled" price="Rs 28" unit="per pack" tag="10 min" />
          <GroceryCard title="Fresh Banana Robusta" meta="4 pcs | handpicked" price="Rs 36" unit="per pack" tag="Fresh" />
          <GroceryCard title="Classic Salted Chips" meta="52 g | snack shelf" price="Rs 20" unit="each" tag="Popular" />
        </div>
      </SectionCard>
    </GuideShell>
  );
}

export function PatternsPage() {
  return (
    <GuideShell
      eyebrow="Patterns / Homepage"
      title="Homepage pattern"
      description="A reference composition that combines the system's foundational and component decisions into a Blinkit-style home journey."
      sidebar={<SidebarList items={['Header', 'Offer band', 'Category zone', 'Shelf composition']} />}
    >
      <SectionCard kicker="Header" title="Lead with utility" description="Place, intent, and cart state should appear before decorative framing.">
        <div className="template-strip">
          <span>Delivering to Salt Lake, Kolkata</span>
          <span>Search milk, bread, eggs</span>
          <span>Cart ready</span>
        </div>
      </SectionCard>

      <PromoBanner
        tag="Offer band"
        title="Free delivery on your first three orders"
        subtitle="Offers should transition directly into browse behavior, not leave users in a dead end."
      />

      <SectionCard kicker="Discovery layer" title="Category-first browse" description="Start the page with visible entry points into familiar needs.">
        <div className="category-grid">
          <CategoryTile icon="V" title="Vegetables" caption="Fresh stock and meal-starting essentials." />
          <CategoryTile icon="B" title="Bakery" caption="Breakfast staples and quick snacks." accent="sun" />
          <CategoryTile icon="H" title="Home Care" caption="Cleaning, refills, and household essentials." accent="tomato" />
          <CategoryTile icon="J" title="Beverages" caption="Hydration, hosting, and chilled add-ons." />
        </div>
      </SectionCard>

      <SectionCard kicker="Shelf layer" title="Repeatable shelf rhythm" description="Keep every shelf readable with the same scan order: product, pack size, price, action.">
        <div className="product-grid">
          <GroceryCard title="Farm Fresh Tomatoes" meta="500 g | sorted" price="Rs 24" unit="per pack" tag="Fresh" />
          <GroceryCard title="Brown Bread" meta="400 g | bakery" price="Rs 48" unit="per loaf" tag="Daily" />
          <GroceryCard title="Orange Juice" meta="1 ltr | chilled" price="Rs 110" unit="per bottle" tag="Combo" />
          <GroceryCard title="Dishwash Liquid" meta="500 ml | home care" price="Rs 129" unit="per bottle" tag="Top rated" />
        </div>
      </SectionCard>
    </GuideShell>
  );
}
