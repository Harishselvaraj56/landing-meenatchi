import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';

export const MobileStickyNav: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Delay showing the sticky nav to let the initial loading animations finish
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
          className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#0B0B0B]/95 backdrop-blur-lg border-t border-luxury-gold/20 pb-safe pt-2 px-4 pb-4 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]"
        >
          <div className="flex gap-3">
            <a 
              href="tel:+917010325350"
              className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl flex items-center justify-center gap-2 font-medium text-sm transition-colors border border-white/5 shadow-lg active:scale-95"
            >
              <Phone className="w-4 h-4 text-luxury-gold" />
              Call Now
            </a>
            
            <a 
              href="https://wa.me/917010325350"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white py-3 rounded-xl flex items-center justify-center gap-2 font-medium text-sm transition-colors shadow-[0_0_15px_rgba(37,211,102,0.3)] active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
