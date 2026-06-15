import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const messages = [
  "Get Latest Collection on WhatsApp",
  "Ask for Today's Offers",
  "Check Product Availability",
  "Get Fashion Recommendations",
  "Contact Our Team Instantly"
];

interface RotatingWhatsAppButtonProps {
  className?: string;
  asLink?: boolean;
}

export const RotatingWhatsAppButton: React.FC<RotatingWhatsAppButtonProps> = ({ className = "", asLink = true }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 4000); // Rotate every 4 seconds
    return () => clearInterval(timer);
  }, []);

  const innerContent = (
    <div className="relative inline-flex items-center justify-center w-full min-w-[280px] md:min-w-[320px] bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white px-8 py-3.5 rounded-full font-medium text-sm md:text-base shadow-[0_0_15px_rgba(37,211,102,0.3)] hover:shadow-[0_0_25px_rgba(37,211,102,0.6)] hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden group">
      {/* Shimmer effect */}
      <div className="absolute inset-0 z-0 pointer-events-none w-[200%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] skew-x-[-20deg] group-hover:translate-x-[50%] transition-transform duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)]" />
      
      <div className="relative z-10 flex items-center gap-2 w-full justify-center">
        <span className="text-lg">💬</span>
        <div className="relative h-6 w-full flex-1 overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute whitespace-nowrap text-center"
            >
              {messages[index]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );

  if (!asLink) {
    return <div className={`inline-block w-full sm:w-auto ${className}`}>{innerContent}</div>;
  }

  return (
    <a 
      href="https://wa.me/917010325350" 
      target="_blank" 
      rel="noopener noreferrer" 
      className={`inline-block w-full sm:w-auto ${className}`}
    >
      {innerContent}
    </a>
  );
};
