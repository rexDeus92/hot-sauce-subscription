import { Section, GrungeDivider } from './ui';
import { motion } from 'framer-motion';

/**
 * How It Works Section - 3 step process
 */
export default function HowItWorks() {
  const steps = [
    {
      icon: '🍑',
      title: 'We Craft',
      description: 'Small batches made fresh every month with locally sourced peppers',
      color: 'from-orange-400 to-red-500'
    },
    {
      icon: '📦',
      title: 'We Package',
      description: 'Hand-bottled, labeled, and boxed with love (and warning labels)',
      color: 'from-red-500 to-red-700'
    },
    {
      icon: '🚚',
      title: 'We Ship',
      description: 'Delivered to your door. You bring the heat to every meal',
      color: 'from-red-700 to-charcoal'
    }
  ];

  return (
    <Section id="how-it-works" bgVariant="default">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="section-title">
          FROM OUR KITCHEN TO <span className="text-terracotta">YOUR DOOR</span>
        </h2>
        <p className="section-subtitle">
          Three simple steps to spice heaven
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative"
          >
            {/* Step Number */}
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-terracotta text-cream rounded-full flex items-center justify-center font-headings font-bold text-xl shadow-lg z-10">
              {index + 1}
            </div>

            {/* Card */}
            <div className="bg-cream rounded-xl shadow-lg p-8 text-center h-full border-2 border-charcoal/10 hover:border-terracotta transition-colors">
              {/* Icon */}
              <motion.div
                className={`w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-5xl shadow-lg`}
                whileHover={{ scale: 1.1, rotate: 10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {step.icon}
              </motion.div>

              {/* Content */}
              <h3 className="font-headings font-bold text-2xl text-charcoal mb-3">
                {step.title}
              </h3>
              <p className="text-charcoalLight">
                {step.description}
              </p>
            </div>

            {/* Connector Arrow (except last) */}
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                <svg className="w-8 h-8 text-terracotta/50" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                </svg>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <GrungeDivider variant="jagged" />
    </Section>
  );
}
