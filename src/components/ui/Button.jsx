import PropTypes from 'prop-types';

/**
 * Reusable Button Component
 * @param {string} variant - 'primary' | 'secondary' | 'outline'
 * @param {string} size - 'sm' | 'md' | 'lg'
 * @param {string} children - Button text
 * @param {function} onClick - Click handler
 * @param {string} className - Additional CSS classes
 * @param {boolean} disabled - Disabled state
 */
export default function Button({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  onClick, 
  className = '',
  disabled = false,
  type = 'button'
}) {
  const baseStyles = 'font-headings font-bold rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-terracotta hover:bg-burntOrange text-cream shadow-lg hover:shadow-xl focus:ring-terracotta',
    secondary: 'border-2 border-terracotta text-terracotta hover:bg-terracotta hover:text-cream focus:ring-terracotta',
    outline: 'border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-cream focus:ring-charcoal',
    vintage: 'bg-vintageYellow hover:bg-yellow-400 text-charcoal shadow-lg hover:shadow-xl focus:ring-vintageYellow'
  };
  
  const sizes = {
    sm: 'py-2 px-4 text-sm',
    md: 'py-3 px-6 text-base',
    lg: 'py-4 px-8 text-lg'
  };

  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed transform-none' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'vintage']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  type: PropTypes.oneOf(['button', 'submit', 'reset'])
};
