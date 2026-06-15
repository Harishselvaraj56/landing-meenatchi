import React, { useEffect, useState, memo } from 'react';
import { motion } from 'framer-motion';

export const AnimatedBackground: React.FC = memo(() => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number; duration: number; color: string }>>([]);

  useEffect(() => {
    // Generate static particles on mount, 100 max
    const generatedParticles = Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100 + 100, // start below
      size: Math.random() * 3 + 1,
      delay: Math.random() * 10,
      duration: Math.random() * 25 + 20,
      color: Math.random() > 0.3 ? '#E5C158' : '#FFFFFF', // 70% gold, 30% white
    }));
    setParticles(generatedParticles);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-transparent">
      {/* 1. Animated Mesh Gradient */}
      <div className="absolute inset-0 opacity-40 mix-blend-screen">
        <motion.div 
          animate={{
            x: ['-5%', '5%', '-5%'],
            y: ['-5%', '5%', '-5%'],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-[50%] bg-[radial-gradient(ellipse_at_center,rgba(201,162,39,0.08)_0%,rgba(140,110,20,0.05)_25%,rgba(20,20,20,0.8)_50%,rgba(0,0,0,1)_100%)] will-change-transform"
        />
      </div>

      {/* 2. Ambient Glow Blobs (Top left, Top right, Center, Bottom) */}
      {/* Top Left - Soft Gold */}
      <motion.div 
        animate={{ x: ['0%', '5%', '0%'], y: ['0%', '5%', '0%'], scale: [1, 1.05, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] max-w-[800px] max-h-[800px] rounded-full opacity-[0.15] will-change-transform blur-3xl"
        style={{ background: 'radial-gradient(circle, #C9A227 0%, transparent 70%)' }}
      />
      
      {/* Top Right - Warm White */}
      <motion.div 
        animate={{ x: ['0%', '-5%', '0%'], y: ['0%', '10%', '0%'], scale: [1, 1.1, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[10%] -right-[10%] w-[45vw] h-[45vw] max-w-[700px] max-h-[700px] rounded-full opacity-[0.08] will-change-transform blur-3xl"
        style={{ background: 'radial-gradient(circle, #FFF5E6 0%, transparent 70%)' }}
      />
      
      {/* Center - Soft Gold */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.15, 0.1] }}
        transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[40%] left-[25%] w-[60vw] h-[60vw] max-w-[900px] max-h-[900px] rounded-full will-change-transform blur-3xl"
        style={{ background: 'radial-gradient(circle, #C9A227 0%, transparent 70%)' }}
      />
      
      {/* Bottom - Champagne Gold */}
      <motion.div 
        animate={{ x: ['0%', '10%', '0%'], y: ['0%', '-5%', '0%'], scale: [1, 1.05, 1] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-[20%] right-[10%] w-[55vw] h-[55vw] max-w-[850px] max-h-[850px] rounded-full opacity-[0.12] will-change-transform blur-3xl"
        style={{ background: 'radial-gradient(circle, #E5C158 0%, transparent 70%)' }}
      />

      {/* 3. Floating golden/white particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full shadow-[0_0_8px_rgba(201,162,39,0.3)] will-change-transform"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: particle.color,
          }}
          animate={{
            y: [0, -400], // Float way up
            x: [0, Math.random() * 60 - 30, Math.random() * -60 + 30, 0], // Drift sideways
            opacity: [0, particle.color === '#E5C158' ? 0.7 : 0.4, 0], // Gold slightly more visible
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
});

AnimatedBackground.displayName = 'AnimatedBackground';
