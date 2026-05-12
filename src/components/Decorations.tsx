"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export const LeafDecoration = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className} 
    fill="currentColor"
  >
    <path d="M50 0C50 0 100 50 50 100C50 100 0 50 50 0Z" opacity="0.1" />
    <path d="M50 10L60 40L90 50L60 60L50 90L40 60L10 50L40 40Z" opacity="0.05" />
  </svg>
);

export const FloatingParticles = () => {
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<{ x: string; y: string; duration: number; delay: number }[]>([]);

  useEffect(() => {
    setMounted(true);
    setParticles([...Array(20)].map(() => ({
      x: Math.random() * 100 + "%",
      y: Math.random() * 100 + "%",
      duration: 10 + Math.random() * 20,
      delay: Math.random() * 10
    })));
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-coffee-300 rounded-full"
          initial={{ 
            x: p.x, 
            y: p.y,
            opacity: 0 
          }}
          animate={{ 
            y: [null, "-100%"],
            opacity: [0, 0.5, 0]
          }}
          transition={{ 
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay
          }}
        />
      ))}
    </div>
  );
};

export const SectionDivider = () => (
  <div className="w-full flex justify-center py-12">
    <svg width="200" height="20" viewBox="0 0 200 20" fill="none" className="text-coffee-200">
      <path d="M0 10C50 10 50 2 100 2C150 2 150 10 200 10" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
    </svg>
  </div>
);

export const CoffeeSteam = ({ className }: { className?: string }) => (
  <motion.svg 
    viewBox="0 0 100 100" 
    className={className}
    animate={{ 
      y: [0, -20, 0],
      opacity: [0.1, 0.3, 0.1]
    }}
    transition={{ 
      duration: 5, 
      repeat: Infinity, 
      ease: "easeInOut" 
    }}
  >
    <path d="M30 80 Q 40 50 30 20" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" />
    <path d="M50 80 Q 60 50 50 20" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" />
    <path d="M70 80 Q 80 50 70 20" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" />
  </motion.svg>
);

export const GrainTexture = () => (
  <svg className="fixed inset-0 pointer-events-none opacity-[0.03] z-[9999]" style={{ filter: 'contrast(150%) brightness(100%)' }}>
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
    </filter>
    <rect width="100%" height="100%" filter="url(#noise)" />
  </svg>
);
