import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

/**
 * Reusable Section Wrapper with animation
 */
export default function Section({ 
  children, 
  className = '', 
  bgVariant = 'default',
  id = ''
}) {
  const bgVariants = {
    default: 'bg-cream',
    paper: 'bg-craft-paper',
    charcoal: 'bg-charcoal text-cream',
    gradient: 'bg-gradient-to-b from-cream to-paper'
  };

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`py-16 md:py-24 ${bgVariants[bgVariant]} ${className}`}
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        {children}
      </div>
    </motion.section>
  );
}

Section.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  bgVariant: PropTypes.oneOf(['default', 'paper', 'charcoal', 'gradient']),
  id: PropTypes.string
};
