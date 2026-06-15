import React, { memo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RotatingWhatsAppButton } from '../ui/RotatingWhatsAppButton';

export const Hero: React.FC = memo(() => {
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 1000], ['0%', '15%']);

  return (
    <section id="home" className="relative h-[100svh] min-h-[600px] flex items-center justify-center overflow-hidden pt-16 md:pt-20 bg-black/60">
      {/* Slow Zoom Background - Zara level cinematic */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.03] }}
          transition={{ duration: 12, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <motion.img
            style={{ y: imageY }}
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
            alt="Cinematic Fashion"
            loading="eager"
            decoding="sync"
            className="w-full h-[120%] -mt-[10%] object-cover opacity-40 mix-blend-luminosity will-change-transform contrast-125"
          />
        </motion.div>
        {/* Luxury Vignette/Gradient - Reduced darkness to reveal image */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/75 via-[#0B0B0B]/40 to-[#0B0B0B]/90 shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-8 text-center mt-8 md:mt-0">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.3 },
            },
          }}
          className="max-w-4xl mx-auto flex flex-col items-center relative"
        >
          {/* Signature Golden Ring (Behind Heading) - Massive Size, Slightly Right */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-[55%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] md:w-[1200px] md:h-[1200px] opacity-[0.08] pointer-events-none -z-10"
          >
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full will-change-transform">
              <circle cx="100" cy="100" r="98" fill="none" stroke="#C9A227" strokeWidth="0.5" strokeDasharray="4 2" />
              <circle cx="100" cy="100" r="90" fill="none" stroke="#C9A227" strokeWidth="0.2" />
              <circle cx="100" cy="100" r="80" fill="none" stroke="#C9A227" strokeWidth="1" opacity="0.5" />
            </svg>
          </motion.div>

          {/* Brand Title */}
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
            }}
            className="mb-4 md:mb-6 relative"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[radial-gradient(circle,rgba(201,162,39,0.15)_0%,transparent_70%)] -z-10" />
            <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A227] via-[#FFF] to-[#C9A227] bg-[length:1000px_100%] animate-[shimmer_8s_linear_infinite] uppercase tracking-[0.3em] md:tracking-[0.4em] text-xs md:text-sm font-medium">
              Sri Meenatchi Textiles
            </h2>
          </motion.div>
          
          {/* Tagline */}
          <motion.h1 
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
            }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-cinzel font-bold text-white mb-4 md:mb-6 leading-[1.15] md:leading-[1.1] tracking-tight drop-shadow-xl px-2"
          >
            Style That Defines <br className="hidden sm:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#C9A227] via-[#FFF] to-[#C9A227] bg-[length:1000px_100%] animate-[shimmer_8s_linear_infinite] font-style-italic inline-block mt-2 sm:mt-0">Every Generation</span>
          </motion.h1>
          
          {/* Subtext */}
          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
            }}
            className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 md:mb-12 max-w-2xl mx-auto font-light leading-relaxed px-4"
          >
            Premium Fashion for Men, Women, Kids, Gym Wear & Lifestyle. Discover a tailored shopping experience in Rayagiri.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
            }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto px-4 sm:px-0"
          >
            <RotatingWhatsAppButton />
          </motion.div>
        </motion.div>
      </div>

    {/* Silk Fabric Wave Effect at the bottom */}
    <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] pointer-events-none z-10 transform translate-y-px">
      <motion.svg
        animate={{ x: [0, -100, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="relative block w-[200%] h-[60px] md:h-[100px] will-change-transform"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 C150,60 350,0 600,30 C850,60 1050,0 1200,0 L1200,120 L0,120 Z"
          fill="none"
          stroke="rgba(201,162,39,0.15)"
          strokeWidth="1"
        ></path>
        <path
          d="M0,30 C200,90 400,10 600,50 C800,90 1000,10 1200,30 L1200,120 L0,120 Z"
          fill="none"
          stroke="rgba(201,162,39,0.25)"
          strokeWidth="2"
        ></path>
        <path
          d="M0,60 C250,120 450,30 600,70 C750,110 950,30 1200,60 L1200,120 L0,120 Z"
          fill="none"
          stroke="rgba(201,162,39,0.1)"
          strokeWidth="1"
        ></path>
        {/* Solid fill to merge smoothly with next section */}
        <path
          d="M0,100 C300,120 600,100 1200,100 L1200,120 L0,120 Z"
          fill="#111111"
        ></path>
      </motion.svg>
    </div>
  </section>
  );
});

Hero.displayName = 'Hero';
