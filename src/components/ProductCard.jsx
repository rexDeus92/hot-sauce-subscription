import { motion } from 'framer-motion';
import { Card } from './ui';

/**
 * Individual Product Card Component
 */
export default function ProductCard({ product, index }) {
  const { name, tagline, description, heatLevel, heatLabel, tastingNotes, price, color, pepper } = product;

  return (
    <Card delay={index * 0.15} className="h-full">
      {/* Bottle Visual */}
      <div className={`h-64 bg-gradient-to-b ${color} relative overflow-hidden`}>
        {/* Bottle Shape */}
        <div className="absolute inset-4 bg-white/10 backdrop-blur-sm rounded-t-full rounded-b-lg">
          {/* Label */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.15, type: 'spring' }}
              className="text-6xl mb-2"
            >
              {pepper}
            </motion.div>
            <div className="bg-cream/90 px-4 py-2 rounded-lg">
              <h3 className="font-headings font-bold text-charcoal text-lg">{name}</h3>
            </div>
          </div>
          
          {/* Heat Level Badge */}
          <div className="absolute top-4 right-4 bg-charcoal text-cream px-3 py-1 rounded-full text-sm font-medium">
            {heatLabel}
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-terracotta font-headings font-semibold mb-2">{tagline}</p>
        <p className="text-charcoalLight mb-4">{description}</p>
        
        {/* Heat Level Indicator */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-charcoal">Heat Level</span>
            <span className="text-sm text-charcoalLight">{heatLevel}/6</span>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5, 6].map((level) => (
              <div
                key={level}
                className={`flex-1 h-2 rounded-full ${
                  level <= heatLevel 
                    ? 'bg-gradient-to-r from-terracotta to-burntOrange' 
                    : 'bg-charcoal/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Tasting Notes */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tastingNotes.map((note) => (
            <span
              key={note}
              className="bg-paper px-3 py-1 rounded-full text-xs font-medium text-charcoal"
            >
              {note}
            </span>
          ))}
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-headings font-bold text-charcoal">
            ${price}
          </span>
          <button className="bg-terracotta hover:bg-burntOrange text-cream px-4 py-2 rounded-lg font-medium transition-colors">
            Add to Cart
          </button>
        </div>
      </div>
    </Card>
  );
}
