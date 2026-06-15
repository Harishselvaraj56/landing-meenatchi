import React, { useEffect, useRef } from 'react';
import { motion, useInView, useSpring } from 'framer-motion';
import { Shield, Users, Sparkles, Heart } from 'lucide-react';

interface AnimatedCounterProps {
  from: number;
  to: number;
  suffix?: string;
  duration?: number;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ from, to, suffix = "" }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  
  const springValue = useSpring(from, {
    damping: 50,
    stiffness: 100,
  });

  useEffect(() => {
    if (inView) {
      springValue.set(to);
    }
  }, [inView, springValue, to]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat('en-US').format(Math.floor(latest)) + suffix;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref}>{from}{suffix}</span>;
};

const stats = [
  { icon: Shield, value: 15, suffix: "+", label: "Years of Trust", delay: 0.1 },
  { icon: Users, value: 5000, suffix: "+", label: "Happy Customers", delay: 0.2 },
  { icon: Sparkles, value: 100, suffix: "+", label: "New Arrivals Every Month", delay: 0.3 },
  { icon: Heart, value: 0, suffix: "", isText: true, textValue: "Family", label: "Shopping Destination", delay: 0.4 },
];

export const Stats: React.FC = () => {
  return (
    <section className="py-16 md:py-24 relative bg-black/60 border-y border-white/5 z-10">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center mb-12">
          <h2 className="font-cinzel text-3xl md:text-5xl font-bold text-white mb-4">
            Why Families Choose Sri Meenatchi Textiles
          </h2>
          <div className="h-[2px] w-24 bg-luxury-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: stat.delay }}
              className="group bg-luxury-card p-8 rounded-2xl border border-white/5 hover:border-luxury-gold/40 hover:shadow-[0_0_30px_rgba(201,162,39,0.15)] transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] text-center relative overflow-hidden flex flex-col items-center justify-center"
            >
              {/* Shine Sweep */}
              <div className="absolute inset-0 z-0 pointer-events-none w-[200%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[150%] skew-x-[-20deg] group-hover:translate-x-[50%] transition-transform duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)]" />

              <div className="w-16 h-16 bg-luxury-gold/10 rounded-full flex items-center justify-center mb-6 text-luxury-gold group-hover:scale-110 group-hover:bg-luxury-gold/20 transition-all duration-500 relative z-10">
                <stat.icon className="w-8 h-8" />
              </div>

              <div className="font-cinzel text-4xl md:text-5xl font-bold text-white mb-2 relative z-10">
                {stat.isText ? (
                  stat.textValue
                ) : (
                  <AnimatedCounter from={0} to={stat.value} suffix={stat.suffix} />
                )}
              </div>

              <p className="text-gray-400 font-light text-sm md:text-base uppercase tracking-wider relative z-10">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
