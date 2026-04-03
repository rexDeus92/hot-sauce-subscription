import { motion } from 'framer-motion';

/**
 * Footer Component
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
      { name: 'Shop All Sauces', href: '#products' },
      { name: 'Subscription', href: '#subscription' },
      { name: 'Recipe Blog', href: '#' },
      { name: 'Gift Cards', href: '#' }
    ],
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Contact', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' }
    ],
    support: [
      { name: 'FAQ', href: '#' },
      { name: 'Shipping Info', href: '#' },
      { name: 'Returns', href: '#' },
      { name: 'Track Order', href: '#' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Accessibility', href: '#' }
    ]
  };

  const socialLinks = [
    { name: 'Instagram', href: '#', icon: '📸', handle: '@FireAndBrimstoneSauce' },
    { name: 'TikTok', href: '#', icon: '🎵', handle: '@FireBrimstoneCo' },
    { name: 'YouTube', href: '#', icon: '▶️', handle: '/FireAndBrimstone' }
  ];

  return (
    <footer className="bg-charcoal text-cream pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-4xl">🔥</span>
              <div>
                <h3 className="font-headings font-bold text-2xl">FIRE & BRIMSTONE</h3>
                <p className="text-charcoalLight text-sm">Small Batches. Big Heat.</p>
              </div>
            </div>
            <p className="text-charcoalLight mb-6 max-w-xs">
              Handcrafted hot sauces for the fearless. Small-batch, all-natural ingredients, 
              aged to perfection.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-terracotta hover:bg-burntOrange flex items-center justify-center transition-colors"
                  aria-label={social.name}
                  title={`${social.name}: ${social.handle}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-headings font-bold text-lg mb-4 text-vintageYellow">Shop</h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-charcoalLight hover:text-terracotta transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-headings font-bold text-lg mb-4 text-vintageYellow">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-charcoalLight hover:text-terracotta transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-headings font-bold text-lg mb-4 text-vintageYellow">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-charcoalLight hover:text-terracotta transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-headings font-bold text-lg mb-4 text-vintageYellow">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-charcoalLight hover:text-terracotta transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-charcoalLight/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-charcoalLight text-sm text-center md:text-left">
              © {currentYear} Fire & Brimstone Sauce Co. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-charcoalLight text-sm">Made with 🔥 and obsession</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
