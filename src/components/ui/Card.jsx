import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

/**
 * Reusable Card Component with animation
 */
export default function Card({ 
  children, 
  className = '', 
  hover = true,
  delay = 0
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { scale: 1.03, y: -5 } : {}}
      className={`bg-cream rounded-xl shadow-lg overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  hover: PropTypes.bool,
  delay: PropTypes.number
};
