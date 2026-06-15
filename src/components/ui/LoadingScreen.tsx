import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoadingScreen: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // 1.5 second loading duration as requested
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B0B0B]"
        >
          <div className="text-center relative">
            {/* Elegant glowing background behind text */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[radial-gradient(circle,rgba(201,162,39,0.15)_0%,transparent_70%)] pointer-events-none"
            />
            
            <motion.h1
              initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-cinzel text-3xl md:text-5xl lg:text-6xl text-white font-bold tracking-wider relative z-10"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-luxury-gold via-[#E5C158] to-luxury-gold/90 uppercase tracking-[0.2em]">
                Sri Meenatchi
              </span>
              <br />
              <span className="text-sm md:text-xl text-gray-400 font-light tracking-[0.4em] uppercase mt-4 block">
                Textiles
              </span>
            </motion.h1>

            {/* Subtle loading line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="h-[1px] w-32 md:w-48 bg-gradient-to-r from-transparent via-luxury-gold to-transparent mx-auto mt-8 origin-center"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
