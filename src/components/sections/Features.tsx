import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { ShieldCheck, Tag, Heart, TrendingUp, MapPin, Grid } from 'lucide-react';

const features = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-luxury-gold" />,
    title: "Premium Quality Products",
    desc: "We source only the finest fabrics to ensure durability, comfort, and undeniable style."
  },
  {
    icon: <Tag className="w-8 h-8 text-luxury-gold" />,
    title: "Affordable Pricing",
    desc: "Experience luxury fashion without the premium price tag. Exceptional value for every purchase."
  },
  {
    icon: <Heart className="w-8 h-8 text-luxury-gold" />,
    title: "Family Shopping Destination",
    desc: "A complete shopping experience with dedicated collections for men, women, and kids."
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-luxury-gold" />,
    title: "Latest Fashion Trends",
    desc: "Stay ahead of the curve with our constantly updated, modern, and traditional fashion collections."
  },
  {
    icon: <MapPin className="w-8 h-8 text-luxury-gold" />,
    title: "Trusted Local Store",
    desc: "A landmark in Rayagiri, proudly serving our community with dedication and trust."
  },
  {
    icon: <Grid className="w-8 h-8 text-luxury-gold" />,
    title: "Wide Fashion Variety",
    desc: "From elegant sarees to modern gym wear, we cater to every generation and occasion."
  }
];

export const Features: React.FC = React.memo(() => {
  return (
    <section className="py-16 md:py-24 relative bg-[#141414]/75">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <SectionHeading 
          title="Why Choose Us" 
          subtitle="Discover what makes Sri Meenatchi Textiles the preferred luxury shopping destination for families."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-luxury-card p-6 md:p-8 rounded-2xl border border-white/5 hover:border-luxury-gold/30 hover:shadow-[0_0_30px_rgba(201,162,39,0.1)] hover:-translate-y-1 transition-all duration-500 group will-change-transform"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-luxury-gold/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-luxury-gold/20 transition-transform duration-500">
                {feature.icon}
              </div>
              <h3 className="text-lg md:text-xl font-cinzel font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed font-light text-sm md:text-base">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

Features.displayName = 'Features';
