import { Section, GrungeDivider } from './ui';
import ProductCard from './ProductCard';
import { products } from '../data/products';

/**
 * Product Showcase Section - Display all 3 hot sauces
 */
export default function ProductShowcase() {
  return (
    <Section id="products" bgVariant="gradient">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="section-title">
          THE HOLY TRINITY OF <span className="text-terracotta">HEAT</span>
        </h2>
        <p className="section-subtitle">
          Three sauces. Three levels of madness. Crafted for those who dare.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>

      <GrungeDivider variant="wave" />
    </Section>
  );
}
