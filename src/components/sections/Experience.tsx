import React, { useEffect, useState, memo } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { LazyImage } from '../ui/LazyImage';

interface CounterProps {
  end: number;
  label: string;
  suffix?: string;
}

const Counter: React.FC<CounterProps> = memo(({ end, label, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [end, inView]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-cinzel text-4xl md:text-5xl lg:text-6xl font-bold text-luxury-gold mb-2 drop-shadow-sm">
        {count}{suffix}
      </div>
      <div className="text-xs md:text-sm uppercase tracking-widest text-gray-400 font-medium">
        {label}
      </div>
    </div>
  );
});

Counter.displayName = 'Counter';

export const Experience: React.FC = memo(() => {
  return (
    <section className="py-16 md:py-24 bg-charcoal-900 relative">
      <div className="absolute inset-0 z-0">
        <LazyImage 
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1000&auto=format&fit=crop" 
          alt="Fashion Experience" 
          wrapperClassName="absolute inset-0 w-full h-full"
          className="opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900 via-charcoal-900/80 to-charcoal-900/40" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl mb-12 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="font-cinzel text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6 leading-tight"
          >
            The Ultimate <br/>
            <span className="text-luxury-gold">Shopping Experience</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-base md:text-lg text-gray-300 leading-relaxed font-light"
          >
            Immerse yourself in a world of premium fabrics, modern fashion, and traditional elegance. 
            We pride ourselves on delivering an exceptional family shopping experience with quality assurance at every step.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 pt-8 md:pt-12 border-t border-white/10">
          <Counter end={10000} suffix="+" label="Happy Customers" />
          <Counter end={5000} suffix="+" label="Product Collections" />
          <Counter end={15} suffix="+" label="Fashion Categories" />
          <Counter end={20} suffix="+" label="Years of Trust" />
        </div>
      </div>
    </section>
  );
});

Experience.displayName = 'Experience';
