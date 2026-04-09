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

export function OverviewPage() {
  return (
    <GuideShell
      eyebrow="Guide / Overview"
      title="A Blinkit-inspired system built for speed, trust, and merchandising"
      description="Blinkit’s interface language is optimized for instant recognition: bold utility bars, high-contrast category grouping, compact product cards, and promotional moments that never hide the next action. This Storybook turns those patterns into a quick orientation guide for both product teams and engineers."
      sidebar={<SidebarList items={['Brand cues', 'Screen anatomy', 'Core metrics', 'Build rules']} />}
    >
      <div className="guide-grid guide-grid--metrics">
        <MetricTile label="Delivery-first promise" value="10 min" detail="Every major surface reinforces urgency and availability." />
        <MetricTile label="Primary action rhythm" value="Search > Browse > Add" detail="Navigation stays shallow and heavily merchandised." />
        <MetricTile label="Visual anchors" value="Yellow + green" detail="Warm urgency paired with freshness and trust." />
      </div>

      <SectionCard
        kicker="What we borrowed"
        title="Key patterns visible on Blinkit’s current website"
        description="Observed from the public Blinkit homepage on April 9, 2026."
      >
        <div className="feature-grid">
          <FeatureCallout title="High-visibility utility header" description="Location, search, login, and cart are treated as persistent retail controls rather than subtle navigation." />
          <FeatureCallout title="Category-led browsing" description="The landing experience quickly turns into visually chunked category discovery, reducing decision time." />
          <FeatureCallout title="Promotional warmth" description="Yellow surfaces and green accents make offers feel friendly, fast, and grocery-native instead of premium-tech." />
          <FeatureCallout title="Dense but readable commerce cards" description="Small cards still preserve price, pack-size, and an obvious add-to-cart action." tone="accent" />
        </div>
      </SectionCard>

      <SectionCard
        kicker="How to use this Storybook"
        title="A walkthrough, not just a component shelf"
        description="Stories are organized from strategic guidance down to reusable UI parts."
      >
        <div className="stack-list">
          <FeatureCallout title="Start in Guide" description="Use the Guide stories for narrative context, anatomy, and design intent before picking components." tone="accent" />
          <FeatureCallout title="Validate in Foundations" description="Colors, type tone, spacing, and content rules live here so design and code decisions share the same source." />
          <FeatureCallout title="Assemble in Templates" description="Page stories demonstrate how merchandising, promotion, and cart-ready cards combine into a Blinkit-like experience." />
        </div>
      </SectionCard>

      <PromoBanner
        tag="System principle"
        title="Make the fastest path feel the most obvious."
        subtitle="Every surface should help the user answer: what can I get right now, how fast, and what should I add next?"
      />
    </GuideShell>
  );
}

export function FoundationsPage() {
  return (
    <GuideShell
      eyebrow="Foundations / Tokens"
      title="Foundations tuned for grocery speed"
      description="These tokens are intentionally practical: strong highlight colors, roomy cards, crisp shadows, and clear success states. They support fast scanning on small screens while still looking polished on desktop."
      sidebar={<SidebarList items={['Color system', 'Type tone', 'Spacing rules', 'Interaction language']} />}
    >
      <SectionCard kicker="Color" title="Warm urgency plus fresh trust" description="A simplified palette derived from Blinkit’s public-facing visual cues.">
        <div className="token-grid">
          <TokenSwatch name="brand.sun" value="#f4cf39" usage="Hero areas, category highlights, promotional chips." />
          <TokenSwatch name="brand.leaf" value="#2f9e44" usage="Cart actions, confirmation states, key interactive emphasis." />
          <TokenSwatch name="brand.ink" value="#202227" usage="Headlines, dense product information, nav labels." />
          <TokenSwatch name="surface.canvas" value="#f7f4ea" usage="Storybook background and low-contrast framing surfaces." />
          <TokenSwatch name="surface.card" value="#fffdf8" usage="Product cards, panels, and guides." />
          <TokenSwatch name="accent.tomato" value="#eb5757" usage="Inventory pressure, urgency chips, limited-time notices." />
        </div>
      </SectionCard>

      <SectionCard kicker="Typography" title="Direct, compact, and highly scannable" description="Retail copy should never sound ornamental when it can be instructional.">
        <div className="feature-grid">
          <FeatureCallout title="Headlines" description="Use short, declarative headings that describe the shelf or action immediately." />
          <FeatureCallout title="Supporting copy" description="Keep descriptions one sentence long and helpful enough for first-time users." />
          <FeatureCallout title="Price blocks" description="Treat pricing as a visual anchor: heavier weight, tighter spacing, no decorative clutter." tone="accent" />
        </div>
      </SectionCard>

      <SectionCard kicker="Spacing" title="Soft containers around dense content" description="The system uses rounded cards and open gutters so the merchandising density never feels stressful.">
        <div className="guide-grid guide-grid--three">
          <MetricTile label="Radius" value="24px" detail="Used across page panels and showcase cards." />
          <MetricTile label="Section gap" value="24-32px" detail="Enough separation for category jumps and offer bands." />
          <MetricTile label="Shadow" value="Soft / low" detail="Cards float gently instead of feeling dashboard-heavy." />
        </div>
      </SectionCard>
    </GuideShell>
  );
}

export function ComponentsPage() {
  return (
    <GuideShell
      eyebrow="Components / Catalog"
      title="Reusable pieces for Blinkit-style browsing"
      description="The goal is not to clone the product UI literally, but to preserve the interaction rhythm that makes it fast to use."
      sidebar={<SidebarList items={['Category tiles', 'Promo banners', 'Product cards', 'System messaging']} />}
    >
      <SectionCard kicker="Browse layer" title="Category discovery" description="Category tiles should look instantly tappable and easy to differentiate.">
        <div className="category-grid">
          <CategoryTile icon="🥛" title="Milk & Dairy" caption="Daily essentials and quick reorders." />
          <CategoryTile icon="🍎" title="Fresh Fruits" caption="Color-rich shelves with freshness cues." accent="sun" />
          <CategoryTile icon="🍪" title="Snacks" caption="Impulse buys and evening add-ons." accent="tomato" />
        </div>
      </SectionCard>

      <SectionCard kicker="Merchandising layer" title="Promotional storytelling" description="Promotions should feel actionable, not like disconnected ad banners.">
        <PromoBanner tag="Launch offer" title="Weekend essentials under 99" subtitle="Use a single hero message and support it with category or cart follow-through below." />
      </SectionCard>

      <SectionCard kicker="Commerce layer" title="Compact grocery cards" description="These cards are optimized for quick comparison and confident adding.">
        <div className="product-grid">
          <GroceryCard title="Amul Taaza Toned Milk" meta="500 ml • chilled" price="₹28" unit="per pack" tag="10 min" />
          <GroceryCard title="Fresh Banana Robusta" meta="4 pcs • handpicked" price="₹36" unit="per pack" tag="Fresh" />
          <GroceryCard title="Classic Salted Chips" meta="52 g • snacking" price="₹20" unit="each" tag="Popular" />
        </div>
      </SectionCard>
    </GuideShell>
  );
}

export function TemplatePage() {
  return (
    <GuideShell
      eyebrow="Templates / Landing Page"
      title="A reference layout for a Blinkit-inspired home screen"
      description="This template shows how the foundations and components come together into a designer-friendly, engineering-ready page structure."
      sidebar={<SidebarList items={['Utility header', 'Offer band', 'Category zone', 'Shelf grid']} />}
    >
      <SectionCard kicker="1. Utility bar" title="Lead with utility, not ornament" description="Location, search, account, and cart deserve the strongest hierarchy.">
        <div className="template-strip">
          <span>Delivering to: Salt Lake, Kolkata</span>
          <span>Search “milk”, “bread”, “eggs”</span>
          <span>Cart ready</span>
        </div>
      </SectionCard>

      <PromoBanner tag="2. Offer band" title="Free delivery on your first three orders" subtitle="Use one promotional statement, then immediately transition into browsing or buying." />

      <SectionCard kicker="3. Discovery" title="Category-first wayfinding" description="Featured categories should sit above long-tail shelves and support a zero-learning-curve browse.">
        <div className="category-grid">
          <CategoryTile icon="🥬" title="Vegetables" caption="Fresh stock and recipe starters." />
          <CategoryTile icon="🍞" title="Bakery" caption="Breakfast and snack staples." accent="sun" />
          <CategoryTile icon="🧼" title="Cleaning" caption="Household essentials and refills." accent="tomato" />
          <CategoryTile icon="🧃" title="Beverages" caption="Quick picks for hydration and hosting." />
        </div>
      </SectionCard>

      <SectionCard kicker="4. Shelf" title="Repeatable product rhythm" description="Once the user reaches a shelf, every card should answer availability, value, and action in one glance.">
        <div className="product-grid">
          <GroceryCard title="Farm Fresh Tomatoes" meta="500 g • sorted" price="₹24" unit="per pack" tag="Fresh" />
          <GroceryCard title="Brown Bread" meta="400 g • bakery" price="₹48" unit="per loaf" tag="Daily" />
          <GroceryCard title="Orange Juice" meta="1 ltr • chilled" price="₹110" unit="per bottle" tag="Combo" />
          <GroceryCard title="Dishwash Liquid" meta="500 ml • home care" price="₹129" unit="per bottle" tag="Top rated" />
        </div>
      </SectionCard>
    </GuideShell>
  );
}
