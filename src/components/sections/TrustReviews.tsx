import React from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

const features = [
  "Premium Quality Products",
  "Affordable Pricing",
  "Excellent Customer Service",
  "Family Shopping Experience"
];

export const TrustReviews: React.FC = () => {
  return (
    <section className="py-24 relative bg-[#1A1A1A]/75 z-10">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading 
          title="Trusted by Families Across Rayagiri" 
          subtitle="Discover why we are the preferred fashion destination in town."
          dark
        />

        <div className="max-w-4xl mx-auto mt-12 bg-luxury-card p-8 md:p-12 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group hover:border-luxury-gold/30 transition-all duration-700">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,162,39,0.1),transparent_50%)]" />

          <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
            {/* Rating Side */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex-shrink-0 text-center md:text-left"
            >
              <div className="flex justify-center md:justify-start gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, type: "spring", stiffness: 300 }}
                  >
                    <Star className="w-8 h-8 fill-luxury-gold text-luxury-gold" />
                  </motion.div>
                ))}
              </div>
              <div className="font-cinzel text-5xl font-bold text-white mb-2">4.8<span className="text-2xl text-gray-400">/5</span></div>
              <p className="text-luxury-gold font-medium tracking-wide uppercase text-sm">Customer Satisfaction</p>
            </motion.div>

            {/* Features Side */}
            <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + idx * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/5 group-hover:bg-white/10 transition-colors duration-300"
                >
                  <CheckCircle className="w-5 h-5 text-[#25D366] flex-shrink-0" />
                  <span className="text-gray-200 font-medium text-sm md:text-base">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
