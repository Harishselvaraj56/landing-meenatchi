import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { LazyImage } from '../ui/LazyImage';

export const About: React.FC = memo(() => {
  return (
    <section id="about" className="py-16 md:py-32 relative bg-[#1A1A1A]/75 overflow-hidden">
      {/* Decorative Floating Glow */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[radial-gradient(circle,rgba(201,162,39,0.1)_0%,transparent_70%)] rounded-full pointer-events-none"
      />

      {/* Animated Vertical Gold Accent Lines */}
      <div className="absolute left-[5%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-luxury-gold/30 to-transparent">
        <motion.div 
          animate={{ y: ["-100%", "300%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="h-1/3 w-full bg-luxury-gold/50"
        />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-16 max-w-6xl mx-auto">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl border border-white/5">
              <LazyImage 
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1000&auto=format&fit=crop" 
                alt="Store Interior" 
                wrapperClassName="absolute inset-0 w-full h-full"
                className="opacity-80 hover:opacity-100 transition-opacity duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark via-transparent to-transparent opacity-80" />
            </div>
            
            {/* Floating Element */}
            <motion.div 
              animate={{ y: [-5, 5, -5] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 bg-luxury-card/95 backdrop-blur-md border border-luxury-gold/20 p-6 md:p-8 rounded-2xl max-w-[240px] md:max-w-[280px] shadow-2xl z-10"
            >
              <div className="text-luxury-gold font-cinzel text-3xl md:text-5xl font-bold mb-2 drop-shadow-md">Premium</div>
              <p className="text-gray-300 font-light text-xs md:text-sm leading-relaxed tracking-wide">Family Fashion Destination in Rayagiri</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 mt-8 md:mt-0"
          >
            <div className="text-left mb-6 md:mb-8">
              <h2 className="font-cinzel text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-white leading-tight">
                Our Story of <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-luxury-gold via-[#E5C158] to-luxury-gold/90 font-style-italic">Elegance</span>
              </h2>
              <div className="h-[2px] w-20 bg-luxury-gold mb-6 md:mb-8" />
            </div>
            
            <div className="space-y-4 md:space-y-6 text-gray-300 text-base md:text-lg leading-relaxed font-light">
              <p>
                Sri Meenatchi Textiles is a trusted fashion destination in Rayagiri offering premium clothing for the entire family. 
              </p>
              <p>
                From traditional sarees and kurtis to modern jeans, shirts, and gym wear, we bring style, comfort, and affordability together in one luxurious shopping experience.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

About.displayName = 'About';
