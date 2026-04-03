import { useState, useEffect } from 'react';
import { Button } from './ui';

/**
 * Header/Navigation Component
 */
export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Products', href: '#products' },
    { name: 'Subscription', href: '#subscription' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Reviews', href: '#testimonials' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-charcoal/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2">
            <span className="text-3xl">🔥</span>
            <span className={`font-headings font-bold text-xl md:text-2xl ${
              isScrolled ? 'text-cream' : 'text-charcoal'
            }`}>
              FIRE & BRIMSTONE
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-body font-medium transition-colors hover:text-terracotta ${
                  isScrolled ? 'text-cream' : 'text-charcoal'
                }`}
              >
                {link.name}
              </a>
            ))}
            <Button 
              variant={isScrolled ? 'vintage' : 'primary'}
              size="sm"
              onClick={() => window.location.href = '#subscription'}
            >
              Subscribe
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 bg-charcoal rounded-lg">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block py-2 px-4 text-cream hover:bg-terracotta transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="px-4 pt-4">
              <Button 
                variant="vintage" 
                size="sm"
                className="w-full"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  window.location.href = '#subscription';
                }}
              >
                Subscribe Now
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
