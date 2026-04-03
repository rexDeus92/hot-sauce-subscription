import { useState } from 'react';
import { Section, Button } from './ui';
import { motion } from 'framer-motion';

/**
 * Subscribe Form Section - Email capture for discount
 */
export default function SubscribeForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      if (email.includes('@')) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    }, 1000);
  };

  return (
    <Section bgVariant="gradient">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-craft-paper rounded-2xl shadow-xl p-8 md:p-12 text-center border-4 border-terracotta"
        >
          {/* Decorative Elements */}
          <div className="text-6xl mb-4">🔥</div>
          
          <h2 className="font-headings font-bold text-3xl md:text-4xl text-charcoal mb-4">
            READY TO FEEL THE BURN?
          </h2>
          <p className="text-charcoalLight text-lg mb-8">
            Join 5,000+ heat seekers. Get 10% off your first box.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-grow">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                disabled={status === 'loading' || status === 'success'}
                className="w-full px-6 py-4 rounded-lg border-2 border-charcoal/20 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none transition-all bg-cream text-charcoal font-body"
                aria-label="Email address"
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={status === 'loading' || status === 'success'}
            >
              {status === 'loading' ? 'Sending...' : status === 'success' ? '✓ You\'re In!' : 'Unlock 10% Off'}
            </Button>
          </form>

          {/* Status Messages */}
          {status === 'success' && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-green-600 font-medium"
            >
              🎉 Welcome to the family! Check your inbox for your discount code.
            </motion.p>
          )}
          
          {status === 'error' && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-red-600 font-medium"
            >
              Please enter a valid email address.
            </motion.p>
          )}

          {/* Microcopy */}
          <p className="mt-6 text-charcoalLight text-sm">
            🔒 No spam. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}
