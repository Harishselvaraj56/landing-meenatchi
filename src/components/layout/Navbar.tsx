import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { cn } from '../ui/Button';

const links = [
  { name: 'Home', href: '#home' },
  { name: 'Collections', href: '#collections' },
  { name: 'About Us', href: '#about' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] py-4',
        isScrolled ? 'bg-[#0B0B0B]/95 backdrop-blur-md shadow-lg py-3 border-b border-white/5' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group z-50 relative p-1">
            <ShoppingBag className="w-7 h-7 md:w-8 md:h-8 text-luxury-gold group-hover:text-luxury-gold/80 transition-colors" />
            <div className="flex flex-col">
              <span className="font-cinzel text-lg md:text-2xl font-bold text-white uppercase tracking-wider leading-none">
                Sri Meenatchi
              </span>
              <span className="text-[9px] md:text-[10px] text-luxury-gold tracking-[0.2em] uppercase mt-1">
                Textiles
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-luxury-gold transition-colors relative group py-2"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-luxury-gold transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
            <a
              href="https://wa.me/917010325350"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-luxury-gold hover:bg-luxury-gold/80 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-luxury-gold/25"
            >
              Contact Us
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white p-2 z-50 relative"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay & Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-[100svh] w-[80%] max-w-sm bg-[#0B0B0B] border-l border-white/10 z-40 md:hidden flex flex-col pt-24 px-6 pb-6 shadow-2xl"
            >
              <nav className="flex flex-col gap-6 flex-1">
                {links.map((link, i) => (
                  <motion.a
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 + 0.1 }}
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-gray-300 hover:text-luxury-gold text-2xl font-cinzel tracking-wide block py-2 border-b border-white/5"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </nav>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-auto"
              >
                <a
                  href="https://wa.me/917010325350"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-luxury-gold text-white text-center py-4 rounded-xl font-medium block w-full shadow-lg shadow-luxury-gold/20"
                >
                  Chat on WhatsApp
                </a>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
