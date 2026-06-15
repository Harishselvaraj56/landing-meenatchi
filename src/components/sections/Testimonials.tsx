import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Customer Review",
    role: "Rayagiri",
    content: "Best textile shop in Rayagiri. Excellent quality and affordable prices.",
    rating: 5
  },
  {
    name: "Customer Review",
    role: "Rayagiri",
    content: "Wide collection for men, women and kids. Friendly service.",
    rating: 5
  },
  {
    name: "Customer Review",
    role: "Rayagiri",
    content: "Perfect family shopping destination with great variety.",
    rating: 5
  }
];

export const Testimonials: React.FC = React.memo(() => {
  return (
    <section className="py-16 md:py-24 bg-[#141414]/75 relative z-10 border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <SectionHeading 
          title="What Our Customers Say" 
          subtitle="Real reviews from families across Rayagiri."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12 md:mt-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl p-6 md:p-8 rounded-3xl relative hover:-translate-y-3 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group"
            >
              <div className="absolute -top-6 md:-top-8 left-6 md:left-8 w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-luxury-gold to-[#E5C158] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(201,162,39,0.4)] group-hover:scale-110 transition-transform duration-500">
                <Quote className="w-5 h-5 md:w-7 md:h-7 text-[#0B0B0B] fill-[#0B0B0B]" />
              </div>
              
              <div className="flex gap-1 mb-6 mt-4 md:mt-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-luxury-gold fill-luxury-gold" />
                ))}
              </div>
              
              <p className="text-gray-200 text-base md:text-lg mb-8 leading-relaxed font-medium">
                "{testimonial.content}"
              </p>
              
              <div className="border-t border-white/10 pt-4 mt-auto">
                <div className="flex gap-1 text-luxury-gold mb-1">⭐⭐⭐⭐⭐</div>
                <h4 className="font-cinzel font-bold text-white text-sm md:text-base">{testimonial.name}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

Testimonials.displayName = 'Testimonials';
