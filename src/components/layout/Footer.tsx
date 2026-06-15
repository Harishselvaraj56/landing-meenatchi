import React from 'react';
import { Share2, MapPin, Phone, Mail, ShoppingBag } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <ShoppingBag className="w-8 h-8 text-luxury-gold" />
              <div className="flex flex-col">
                <span className="font-cinzel text-2xl font-bold text-white uppercase tracking-wider leading-none">
                  Sri Meenatchi
                </span>
                <span className="text-[10px] text-luxury-gold tracking-[0.2em] uppercase mt-1">
                  Textiles
                </span>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your premium family fashion destination in Rayagiri. Discover luxury collections for men, women, and kids.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-luxury-gold transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]">
                <Share2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-cinzel text-xl text-white mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Collections', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-gray-400 hover:text-luxury-gold transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="font-cinzel text-xl text-white mb-6">Collections</h3>
            <ul className="space-y-4">
              {['Men\'s Wear', 'Women\'s Wear', 'Kids Fashion', 'Gym Wear', 'Sarees & Kurtis'].map((link) => (
                <li key={link}>
                  <a href="#collections" className="text-gray-400 hover:text-luxury-gold transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-cinzel text-xl text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-luxury-gold shrink-0 mt-1" />
                <span>Rayagiri, Tenkasi District,<br />Tamil Nadu, India</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-luxury-gold shrink-0" />
                <a href="tel:+917010325350" className="hover:text-luxury-gold transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]">+91 70103 25350</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-luxury-gold shrink-0" />
                <a href="mailto:harishselvaraj56@gmail.com" className="hover:text-luxury-gold transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]">harishselvaraj56@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Sri Meenatchi Textiles. All Rights Reserved.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-luxury-gold transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]">Privacy Policy</a>
            <a href="#" className="hover:text-luxury-gold transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
