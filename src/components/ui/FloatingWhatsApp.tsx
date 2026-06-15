import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <motion.a
      href="https://wa.me/917010325350"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-2xl hover:bg-green-600 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group"
      aria-label="Chat on WhatsApp"
    >
      <div className="absolute inset-0 rounded-full animate-ping bg-green-500 opacity-20" />
      <MessageCircle className="w-8 h-8 relative z-10" />
      <span className="absolute right-16 bg-white text-charcoal-900 px-4 py-2 rounded-lg font-medium text-sm shadow-xl opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] pointer-events-none whitespace-nowrap">
        Chat with us
      </span>
    </motion.a>
  );
};
