import { CategoryTile } from '../components/CategoryTile';
import { GroceryCard } from '../components/GroceryCard';
import { PromoBanner } from '../components/PromoBanner';

export default {
  title: 'Components/Commerce',
  tags: ['autodocs'],
};

export const CategoryDiscovery = {
  render: () => (
    <div className="story-pad">
      <div className="category-grid">
        <CategoryTile icon="🥛" title="Milk & Dairy" caption="Quick refills and breakfast staples." />
        <CategoryTile icon="🍎" title="Fresh Fruits" caption="Bright, freshness-forward category treatment." accent="sun" />
        <CategoryTile icon="🍪" title="Snacks" caption="Impulse-friendly, compact browsing tiles." accent="tomato" />
      </div>
    </div>
  ),
};

export const PromotionalBanner = {
  render: () => (
    <div className="story-pad">
      <PromoBanner
        tag="Campaign"
        title="Stock up in under 10 minutes"
        subtitle="A promo banner should support a shelf or category action, not distract from it."
      />
    </div>
  ),
};

export const ProductShelfCards = {
  render: () => (
    <div className="story-pad">
      <div className="product-grid">
        <GroceryCard title="Greek Yogurt" meta="400 g • protein rich" price="₹85" unit="per tub" tag="New" />
        <GroceryCard title="Green Capsicum" meta="250 g • fresh" price="₹32" unit="per pack" tag="Fresh" />
        <GroceryCard title="Instant Noodles" meta="4 pack • pantry" price="₹56" unit="per combo" tag="Value" />
      </div>
    </div>
  ),
};
