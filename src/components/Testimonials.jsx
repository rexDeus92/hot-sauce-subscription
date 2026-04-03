import { Section, Card, GrungeDivider } from './ui';
import { testimonials } from '../data/testimonials';
import { motion } from 'framer-motion';

/**
 * Testimonials Section - Customer reviews
 */
export default function Testimonials() {
  return (
    <Section id="testimonials" bgVariant="charcoal">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="section-title text-cream">
          VICTIMS OF OUR <span className="text-terracotta">SAUCE</span>
        </h2>
        <p className="section-subtitle text-charcoalLight">
          Don't just take our word for it
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <Card hover={false} className="h-full bg-cream">
              <div className="p-8">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-vintageYellow text-xl">⭐</span>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-charcoal font-body text-lg mb-6 italic">
                  "{testimonial.quote}"
                </blockquote>

                {/* Divider */}
                <div className="w-16 h-1 bg-terracotta mb-4" />

                {/* Author */}
                <div className="flex items-center gap-4">
                  {/* Avatar Placeholder */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-terracotta to-burntOrange flex items-center justify-center text-cream font-headings font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-headings font-bold text-charcoal">
                      {testimonial.name}
                    </p>
                    <p className="text-charcoalLight text-sm">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <GrungeDivider variant="wave" />
    </Section>
  );
}
