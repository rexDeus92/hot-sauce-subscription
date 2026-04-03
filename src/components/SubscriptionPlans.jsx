import { Section, Card, Button, GrungeDivider } from './ui';
import { plans } from '../data/plans';
import { motion } from 'framer-motion';

/**
 * Subscription Plans Section
 */
export default function SubscriptionPlans() {
  return (
    <Section id="subscription" bgVariant="paper">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="section-title">
          CHOOSE YOUR <span className="text-terracotta">HEAT JOURNEY</span>
        </h2>
        <p className="section-subtitle">
          Cancel anytime. No questions asked.
        </p>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className={`relative ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
          >
            {/* Popular Badge */}
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                <span className="bg-vintageYellow text-charcoal px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  {plan.badge}
                </span>
              </div>
            )}

            <Card 
              hover={false}
              className={`h-full ${
                plan.popular 
                  ? 'border-4 border-terracotta shadow-2xl' 
                  : 'border-2 border-charcoal/10'
              }`}
            >
              {/* Plan Header */}
              <div className="bg-charcoal text-cream p-6 text-center">
                <h3 className="font-headings font-bold text-2xl mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-headings font-bold text-terracotta">
                    ${plan.price}
                  </span>
                  <span className="text-charcoalLight">/{plan.period}</span>
                </div>
                <p className="text-vintageYellow font-medium mt-2">
                  Save {plan.savePercent}%
                </p>
              </div>

              {/* Features */}
              <div className="p-6 flex-grow">
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + featureIndex * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <span className="text-terracotta text-xl">✓</span>
                      <span className="text-charcoalLight">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="p-6 pt-0">
                <Button
                  variant={plan.popular ? 'primary' : 'secondary'}
                  size="lg"
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <GrungeDivider variant="dots" />
    </Section>
  );
}
