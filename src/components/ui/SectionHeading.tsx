import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle, dark = false }) => {
  return (
    <div className="text-center mb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className={`font-cinzel text-4xl md:text-5xl font-bold mb-4 ${dark ? 'text-charcoal-900' : 'text-white'}`}>
          {title}
        </h2>
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-[1px] w-12 bg-luxury-gold" />
          <div className="w-2 h-2 rotate-45 bg-luxury-gold" />
          <div className="h-[1px] w-12 bg-luxury-gold" />
        </div>
        {subtitle && (
          <p className={`max-w-2xl mx-auto text-lg ${dark ? 'text-gray-600' : 'text-gray-400'}`}>
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  );
};
